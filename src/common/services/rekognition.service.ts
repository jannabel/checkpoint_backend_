import { Injectable, BadRequestException } from '@nestjs/common';
import { RekognitionClient, SearchFacesByImageCommand, IndexFacesCommand, CreateCollectionCommand, DescribeCollectionCommand, DeleteFacesCommand, ListFacesCommand, DetectLabelsCommand, DetectTextCommand } from '@aws-sdk/client-rekognition';

@Injectable()
export class RekognitionService {
  private rekognitionClient: RekognitionClient;
  private readonly collectionId: string;
  private collectionVerified: boolean = false;

  constructor() {
    // Use environment variable if provided, otherwise use default based on environment
    const defaultCollectionId = process.env.NODE_ENV === 'production' 
      ? 'employee-faces-prod' 
      : 'employee-faces';
    this.collectionId = process.env.AWS_REKOGNITION_COLLECTION_ID || defaultCollectionId;
    
    // Initialize AWS Rekognition client
    this.rekognitionClient = new RekognitionClient({
      region: process.env.AWS_REGION || 'us-east-1',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
      },
    });
  }

  /**
   * Ensure the face collection exists, create it if it doesn't
   * Only attempts to create if needed, handles permission errors gracefully
   */
  private async ensureCollectionExists(): Promise<void> {
    try {
      await this.rekognitionClient.send(
        new DescribeCollectionCommand({
          CollectionId: this.collectionId,
        })
      );
      console.log(`Rekognition collection '${this.collectionId}' already exists`);
    } catch (error: any) {
      // Handle permission errors - try to create collection anyway
      if (error.name === 'AccessDeniedException' || error.code === 'AccessDeniedException') {
        console.log(`Cannot describe collection '${this.collectionId}' (permission denied). Attempting to create it...`);
        // Try to create collection even if we can't describe it
        try {
          await this.rekognitionClient.send(
            new CreateCollectionCommand({
              CollectionId: this.collectionId,
            })
          );
          console.log(`✅ Created Rekognition collection '${this.collectionId}'`);
        } catch (createError: any) {
          if (createError.name === 'ResourceAlreadyExistsException' || createError.code === 'ResourceAlreadyExistsException') {
            console.log(`✅ Collection '${this.collectionId}' already exists (couldn't verify due to permissions, but creation confirmed it exists)`);
            return;
          }
          if (createError.name === 'AccessDeniedException' || createError.code === 'AccessDeniedException') {
            console.warn(`⚠️ Permission denied to create collection '${this.collectionId}'. The collection may need to be created manually.`);
            // Don't throw - let the operation proceed and fail naturally if collection doesn't exist
            return;
          }
          throw createError;
        }
        return;
      }

      if (error.name === 'ResourceNotFoundException') {
        try {
          await this.rekognitionClient.send(
            new CreateCollectionCommand({
              CollectionId: this.collectionId,
            })
          );
          console.log(`✅ Created Rekognition collection '${this.collectionId}'`);
        } catch (createError: any) {
          // Handle permission errors for creation
          if (createError.name === 'AccessDeniedException' || createError.code === 'AccessDeniedException') {
            console.warn(`⚠️ Permission denied to create collection '${this.collectionId}'. The collection needs to be created manually.`);
            // Don't throw - the collection might already exist or needs manual setup
            return;
          }
          if (createError.name === 'ResourceAlreadyExistsException' || createError.code === 'ResourceAlreadyExistsException') {
            console.log(`✅ Collection '${this.collectionId}' already exists`);
            return;
          }
          console.error('Failed to create Rekognition collection:', createError);
          // Only throw if it's not a permission issue
          if (createError.name !== 'AccessDeniedException' && createError.code !== 'AccessDeniedException') {
            throw createError;
          }
        }
      } else {
        // For other errors, log but don't fail initialization
        console.warn(`Could not ensure collection exists: ${error.message}`);
      }
    }
  }

  /**
   * Index a face image in the collection for an employee
   */
  async indexFace(employeeId: string, imageBytes: Buffer): Promise<string> {
    let retryAfterCreate = false;
    
    try {
      // Try to ensure collection exists before indexing
      try {
        await this.ensureCollectionExists();
      } catch (error) {
        // Continue anyway - collection might exist or will be created by the operation
        console.warn('Could not verify collection exists, attempting to index face anyway');
      }

      const command = new IndexFacesCommand({
        CollectionId: this.collectionId,
        Image: {
          Bytes: imageBytes,
        },
        ExternalImageId: employeeId, // Use employee ID as external ID
        MaxFaces: 1,
        QualityFilter: 'AUTO',
      });

      const response = await this.rekognitionClient.send(command);
      
      // If collection doesn't exist, IndexFacesCommand will also fail with ResourceNotFoundException
      // Try to create collection and retry
      if (!response.FaceRecords || response.FaceRecords.length === 0) {
        throw new BadRequestException('No face detected in the image');
      }

      const faceRecord = response.FaceRecords[0];
      if (!faceRecord.Face) {
        throw new BadRequestException('Face indexing failed');
      }

      console.log(`Face indexed for employee ${employeeId}, FaceId: ${faceRecord.Face.FaceId}`);
      return faceRecord.Face.FaceId || '';
    } catch (error: any) {
      // Handle case where collection doesn't exist (only retry once)
      if (!retryAfterCreate && (error.name === 'ResourceNotFoundException' || error.code === 'ResourceNotFoundException')) {
        console.log(`Collection '${this.collectionId}' does not exist. Attempting to create it...`);
        try {
          await this.ensureCollectionExists();
          // Retry the command directly (not recursively calling the method)
          retryAfterCreate = true;
          const retryCommand = new IndexFacesCommand({
            CollectionId: this.collectionId,
            Image: {
              Bytes: imageBytes,
            },
            ExternalImageId: employeeId,
            MaxFaces: 1,
            QualityFilter: 'AUTO',
          });
          
          const retryResponse = await this.rekognitionClient.send(retryCommand);
          
          if (!retryResponse.FaceRecords || retryResponse.FaceRecords.length === 0) {
            throw new BadRequestException('No face detected in the image');
          }

          const faceRecord = retryResponse.FaceRecords[0];
          if (!faceRecord.Face) {
            throw new BadRequestException('Face indexing failed');
          }

          console.log(`Face indexed for employee ${employeeId}, FaceId: ${faceRecord.Face.FaceId}`);
          return faceRecord.Face.FaceId || '';
        } catch (createError: any) {
          if (createError.name === 'AccessDeniedException' || createError.code === 'AccessDeniedException') {
            throw new BadRequestException(`Collection '${this.collectionId}' does not exist and cannot be created due to insufficient permissions. Please create the collection manually or update IAM permissions.`);
          }
          throw new BadRequestException(`Failed to create collection: ${createError.message}`);
        }
      }
      console.error('Error indexing face:', error);
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException('Failed to index face: ' + error.message);
    }
  }

  /**
   * Search for a face in the collection using an image
   */
  async searchFaceByImage(imageBytes: Buffer, similarityThreshold: number = 90): Promise<{ employeeId: string; similarity: number } | null> {
    try {
      // Only verify collection once, then skip verification for performance
      if (!this.collectionVerified) {
        try {
          await this.ensureCollectionExists();
          this.collectionVerified = true;
        } catch (error) {
          // Continue anyway - collection might exist or will be created
          console.warn('Could not verify collection exists, attempting to search anyway');
        }
      }

      const command = new SearchFacesByImageCommand({
        CollectionId: this.collectionId,
        Image: {
          Bytes: imageBytes,
        },
        MaxFaces: 1,
        FaceMatchThreshold: similarityThreshold,
      });

      const response = await this.rekognitionClient.send(command);

      if (!response.FaceMatches || response.FaceMatches.length === 0) {
        return null;
      }

      const faceMatch = response.FaceMatches[0];
      if (!faceMatch.Face || !faceMatch.Face.ExternalImageId) {
        return null;
      }

      return {
        employeeId: faceMatch.Face.ExternalImageId,
        similarity: faceMatch.Similarity || 0,
      };
    } catch (error: any) {
      // Handle case where collection doesn't exist
      if (error.name === 'ResourceNotFoundException' || error.code === 'ResourceNotFoundException') {
        console.warn(`Collection '${this.collectionId}' does not exist. Attempting to create it...`);
        try {
          await this.ensureCollectionExists();
          // Retry the search after creating the collection (but it will likely still be empty)
          throw new BadRequestException('Collection created but no faces are registered yet. Please register a face first.');
        } catch (createError: any) {
          if (createError.name === 'AccessDeniedException' || createError.code === 'AccessDeniedException') {
            throw new BadRequestException(`Collection '${this.collectionId}' does not exist and cannot be created due to insufficient permissions. Please create the collection manually or update IAM permissions.`);
          }
          throw new BadRequestException(`Collection '${this.collectionId}' does not exist. Please register a face first.`);
        }
      }
      console.error('Error searching face:', error);
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException('Failed to search face: ' + error.message);
    }
  }

  /**
   * Delete all faces for an employee
   */
  async deleteEmployeeFaces(employeeId: string): Promise<void> {
    try {
      // First, list all faces with this external image ID
      const listCommand = new ListFacesCommand({
        CollectionId: this.collectionId,
        MaxResults: 1000,
      });

      const listResponse = await this.rekognitionClient.send(listCommand);
      
      if (!listResponse.Faces) {
        return;
      }

      // Find faces with matching external image ID
      const faceIds = listResponse.Faces
        .filter(face => face.ExternalImageId === employeeId)
        .map(face => face.FaceId)
        .filter((id): id is string => !!id);

      if (faceIds.length === 0) {
        return;
      }

      // Delete the faces
      const deleteCommand = new DeleteFacesCommand({
        CollectionId: this.collectionId,
        FaceIds: faceIds,
      });

      await this.rekognitionClient.send(deleteCommand);
      console.log(`Deleted ${faceIds.length} face(s) for employee ${employeeId}`);
    } catch (error) {
      console.error('Error deleting employee faces:', error);
      throw new BadRequestException('Failed to delete employee faces: ' + error.message);
    }
  }

  /**
   * Detect if an image contains a face
   */
  async detectFace(imageBytes: Buffer): Promise<boolean> {
    try {
      const command = new IndexFacesCommand({
        CollectionId: this.collectionId,
        Image: {
          Bytes: imageBytes,
        },
        MaxFaces: 1,
      });

      const response = await this.rekognitionClient.send(command);
      return (response.FaceRecords?.length || 0) > 0;
    } catch (error) {
      console.error('Error detecting face:', error);
      return false;
    }
  }

  /**
   * Validate image for anti-spoofing - check for electronic devices, screens, text, etc.
   * Returns true if image is safe (no spoofing detected), throws error if spoofing detected
   */
  async validateAntiSpoofing(imageBytes: Buffer): Promise<void> {
    try {
      // Execute label and text detection in parallel for better performance
      // Reduced MaxLabels for faster processing (we only need to detect suspicious objects)
      const labelsCommand = new DetectLabelsCommand({
        Image: {
          Bytes: imageBytes,
        },
        MaxLabels: 20, // Reduced from 50 for faster processing
        MinConfidence: 70, // Only consider labels with 70%+ confidence
      });

      const textCommand = new DetectTextCommand({
        Image: {
          Bytes: imageBytes,
        },
      });

      // Execute both commands in parallel
      const [labelsResponse, textResponse] = await Promise.all([
        this.rekognitionClient.send(labelsCommand),
        this.rekognitionClient.send(textCommand),
      ]);

      // Check for electronic devices and suspicious objects
      // High confidence required for electronic devices
      const suspiciousLabels = [
        'Mobile Phone',
        'Phone',
        'Smartphone',
        'Computer',
        'Desktop Computer',
        'Laptop',
        'Tablet',
        'Screen',
        'Monitor',
        'Display',
        'Television',
        'TV',
        'Electronics',
      ];

      if (labelsResponse.Labels) {
        const detectedLabels = labelsResponse.Labels.map(label => label.Name || '').filter(Boolean);
        
        for (const label of labelsResponse.Labels) {
          const labelName = (label.Name || '').toLowerCase();
          const confidence = label.Confidence || 0;

          // Check if any suspicious label is detected with high confidence
          for (const suspicious of suspiciousLabels) {
            if (labelName.includes(suspicious.toLowerCase()) && confidence >= 70) {
              console.warn(`Anti-spoofing: Detected suspicious object "${label.Name}" with ${confidence.toFixed(2)}% confidence`);
              throw new BadRequestException(
                `Invalid image: Detected electronic device or screen. Please use your actual face, not a photo or screen.`
              );
            }
          }
        }
      }

      // If significant text is detected, it might be a photo of a screen
      if (textResponse.TextDetections && textResponse.TextDetections.length > 0) {
        // Filter for lines of text with high confidence (indicating a screen with text)
        const significantTextLines = textResponse.TextDetections.filter(
          detection => detection.Type === 'LINE' && (detection.Confidence || 0) >= 85
        );

        // Filter for words (might indicate text on a screen)
        const significantWords = textResponse.TextDetections.filter(
          detection => detection.Type === 'WORD' && (detection.Confidence || 0) >= 90
        );

        // If we detect multiple lines of text OR many words, it's likely a photo of a screen
        if (significantTextLines.length >= 3 || significantWords.length >= 5) {
          console.warn(`Anti-spoofing: Detected ${significantTextLines.length} text lines and ${significantWords.length} words in image`);
          throw new BadRequestException(
            `Invalid image: Detected text/screen content. Please use your actual face, not a photo of a screen or device.`
          );
        }
      }

      // Check for hand objects (might be holding a device)
      const handLabels = labelsResponse.Labels?.filter(
        label => (label.Name?.toLowerCase().includes('hand') || label.Name?.toLowerCase().includes('finger')) 
                 && (label.Confidence || 0) >= 75
      );

      if (handLabels && handLabels.length > 0) {
        // Check if there are both hands and electronic devices
        const hasElectronics = labelsResponse.Labels?.some(
          label => suspiciousLabels.some(s => label.Name?.toLowerCase().includes(s.toLowerCase())) 
                   && (label.Confidence || 0) >= 70
        );

        if (hasElectronics) {
          console.warn(`Anti-spoofing: Detected hands with electronic devices`);
          throw new BadRequestException(
            `Invalid image: Detected hands holding electronic device. Please use your actual face, not a photo.`
          );
        }
      }

      console.log('✅ Anti-spoofing validation passed');
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      console.error('Error during anti-spoofing validation:', error);
      // Don't fail on validation errors - just log and continue
      // If it's a critical validation, we should throw, but for now we'll be lenient
      throw new BadRequestException('Failed to validate image authenticity: ' + error.message);
    }
  }
}
