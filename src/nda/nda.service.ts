import { Injectable } from '@nestjs/common';
import { CreateNdaDto } from './dto/create-nda.dto';
import { UpdateNdaDto } from './dto/update-nda.dto';
import { PrismaService } from '../prisma/prisma.service';
import { PDFDocument } from 'pdf-lib';
import * as fs from 'fs';
import { Nda } from './entities/nda.entity';
import * as dayjs from 'dayjs';
import 'dayjs/locale/es'; 
import { fromPath } from 'pdf2pic';
import * as path from 'path';
import { RegisterVisitDto, VisitorDto } from '../visitors/dto/create-visitor.dto';

@Injectable()
export class NdaService {

  constructor(private prisma: PrismaService) {
    // Crear directorios necesarios
    this.ensureDirectoriesExist();
    // Limpiar imágenes antiguas al iniciar el servicio
    this.cleanupOldImages();
  }
  create(createNdaDto: CreateNdaDto) {
    return this.prisma.nDA.create({
      data: {
        ...createNdaDto,
        isActive: true,
      },
    });
  }

  findAll() {
    return this.prisma.nDA.findMany({
      where: { isActive: true },
    });
  }

  findActive() {
    return this.prisma.nDA.findFirst({
      where: { isActive: true },
    });
  }

  findOne(id: number) {
    return this.prisma.nDA.findUnique({
      where: { id: id.toString() },
    });
  }

  update(id: number, updateNdaDto: UpdateNdaDto) {
    return this.prisma.nDA.update({
      where: { id: id.toString() },
      data: updateNdaDto,
    });
  }

  remove(id: number) {
    return this.prisma.nDA.update({
      where: { id: id.toString() },
      data: { isActive: false },
    });
  }

async fillPdfFromUrl(user: VisitorDto) {
  try {
  // URL del PDF con campos de formulario
  console.log('Filling PDF for user:', user);
  const url = await this.findActive().then((nda) => nda?.url || '');
  console.log('PDF URL:', url);

  const response = await fetch(url);
  console.log('Response status:', response.status);
  const arrayBuffer = await response.arrayBuffer();
  console.log('ArrayBuffer loaded:', arrayBuffer);
  const pdfDoc = await PDFDocument.load(arrayBuffer);
  console.log('PDF loaded successfully');

  const form = pdfDoc.getForm();
  console.log('Form loaded successfully');


   var date =dayjs();
  // Asigna valores a los campos
  form.getTextField('Text1').setText(user.name); // day
  form.getTextField('Text2').setText(user.documentNumber); 
  form.getTextField('Text3').setText(date.format('MMMM DD, YYYY')); // date
  form.getTextField('Text5').setText(user.company ?? ''); // company


const fields = form.getFields();
fields.forEach(field => {
  console.log(`Campo: ${field.getName()}`);
});

  // (Opcional) puedes hacer que los campos no sean editables
  // form.flatten();

  // Guarda el PDF modificado
  const pdfBytes = await pdfDoc.save();
  const tmpDir = path.join(__dirname, '../../tmp/pdf');
  const tmpPath = path.join(tmpDir, 'temp.pdf');

  // Crear el directorio si no existe
  if (!fs.existsSync(tmpDir)) {
    fs.mkdirSync(tmpDir, { recursive: true });
    console.log('Created tmp/pdf directory:', tmpDir);
  }

  fs.writeFileSync(tmpPath, pdfBytes);
  const images = await this.convertPdfToImages(tmpPath);
  fs.unlinkSync(tmpPath);
  return images;}
  catch (error) {
    console.error('Error filling PDF:', error);
    throw new Error('Failed to fill PDF');    }
}

async fillPdfWithVisitorInfoAndSignature(
  visitorName: string,
  documentNumber: string,
  company: string,
  signatureImage?: string,
  ndaUrl?: string,
) {
  try {
    // Get active NDA URL
    let url = ndaUrl;
    if (!url) {
      const activeNda = await this.findActive();
      url = activeNda?.url || '';
    }

    if (!url) {
      throw new Error('No active NDA found');
    }

    console.log('Filling PDF for visitor:', visitorName);
    console.log('PDF URL:', url);

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch PDF: ${response.statusText}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    console.log('PDF loaded successfully');

    const form = pdfDoc.getForm();
    console.log('Form loaded successfully');

    const date = dayjs();
    // Fill form fields
    try {
      form.getTextField('Text1').setText(visitorName);
    } catch (e) {
      console.warn('Could not set Text1:', e);
    }

    try {
      form.getTextField('Text2').setText(documentNumber || '');
    } catch (e) {
      console.warn('Could not set Text2:', e);
    }

    try {
      form.getTextField('Text3').setText(date.format('MMMM DD, YYYY'));
    } catch (e) {
      console.warn('Could not set Text3:', e);
    }

    // Get Text5 field position before flattening (to place signature below it)
    let text5YPosition: number | null = null;
    try {
      const text5Field = form.getTextField('Text5');
      text5Field.setText(company || '');
      // Try to get the field's position - pdf-lib doesn't directly expose this,
      // so we'll use a default position based on typical PDF layouts
      text5YPosition = null; // Will use estimated position
    } catch (e) {
      console.warn('Could not set Text5:', e);
    }

    // Flatten form to make fields non-editable (do this before adding signature)
    form.flatten();
    console.log('Form flattened successfully');

        // Embed signature image if provided (after flattening to ensure it's visible)
    if (signatureImage) {
      console.log('Signature image provided, attempting to embed...');
      console.log(`Signature length: ${signatureImage.length}, starts with: ${signatureImage.substring(0, 50)}...`);
      try {
        const pages = pdfDoc.getPages();
        // Get the second page (index 1) or last page if there's only one page
        const targetPage = pages.length > 1 ? pages[1] : pages[pages.length - 1];
        const { width, height } = targetPage.getSize();
        console.log(`Target page: ${pages.length > 1 ? 'second' : 'last'}, Page size: ${width}x${height}`);

        // Decode base64 signature image
        let imageBytes: Uint8Array;
        
        // Handle base64 data URL (e.g., "data:image/png;base64,...")
        if (signatureImage.startsWith('data:')) {
          const base64Data = signatureImage.split(',')[1];
          imageBytes = Uint8Array.from(Buffer.from(base64Data, 'base64'));
          console.log('Decoded signature from data URL');
        } 
        // Handle URL (full URL or construct Supabase URL if needed)
        else if (signatureImage.startsWith('http://') || signatureImage.startsWith('https://')) {
          const imageResponse = await fetch(signatureImage);
          if (!imageResponse.ok) {
            throw new Error(`Failed to fetch signature image from URL: ${imageResponse.status} ${imageResponse.statusText}`);
          }
          const imageArrayBuffer = await imageResponse.arrayBuffer();
          imageBytes = new Uint8Array(imageArrayBuffer);
          console.log('Fetched signature from URL');
        }
        // Try Supabase storage URL construction (if stored as path)
        else {
          // Check if it looks like a Supabase storage path (starts with / or images/)
          if (signatureImage.startsWith('/') || signatureImage.startsWith('images/')) {
            const supabaseBaseUrl = 'https://xsnvhpjzdpwgmfhjroii.supabase.co/storage/v1/object/public';
            // Ensure path starts with /
            const path = signatureImage.startsWith('/') ? signatureImage : `/${signatureImage}`;
            const fullUrl = `${supabaseBaseUrl}${path}`;
            console.log(`Constructed Supabase URL: ${fullUrl}`);
            
            try {
              const imageResponse = await fetch(fullUrl);
              if (!imageResponse.ok) {
                throw new Error(`Failed to fetch signature from Supabase: ${imageResponse.status} ${imageResponse.statusText}`);
              }
              const imageArrayBuffer = await imageResponse.arrayBuffer();
              imageBytes = new Uint8Array(imageArrayBuffer);
              console.log('Fetched signature from Supabase storage');
            } catch (fetchError) {
              throw new Error(`Failed to fetch signature from Supabase storage: ${fetchError.message}`);
            }
          }
          // Try base64 decoding (might be stored as base64 string)
          else {
            try {
              // Remove any whitespace and newlines from the string
              const cleanedBase64 = signatureImage.replace(/\s/g, '');
              // Try to decode as base64
              imageBytes = Uint8Array.from(Buffer.from(cleanedBase64, 'base64'));
              console.log('Decoded signature from base64 string');
            } catch (base64Error) {
              // If base64 decoding fails, try file path as fallback
              if (fs.existsSync(signatureImage)) {
                imageBytes = fs.readFileSync(signatureImage);
                console.log('Read signature from file path');
              } else {
                throw new Error(`Failed to decode signature. Tried Supabase URL, base64 decoding, and file path. Base64 error: ${base64Error.message}. Signature preview: ${signatureImage.substring(0, 100)}...`);
              }
            }
          }
        }

        // Determine image type and embed
        let image;
        try {
          image = await pdfDoc.embedPng(imageBytes);
          console.log('Embedded signature as PNG');
        } catch (e) {
          try {
            image = await pdfDoc.embedJpg(imageBytes);
            console.log('Embedded signature as JPG');
          } catch (e2) {
            console.error('Could not embed image as PNG or JPG:', e2);
            throw new Error('Unsupported image format');
          }
        }

        const imageDims = image.scale(0.15); // Scale signature to 15% of original size (smaller)

        // Position signature on second page, below company name
        // Assuming standard letter size: 8.5x11 inches = 612x792 points
        // Position at the very bottom of the page, below company name field
        const signatureWidth = imageDims.width;
        const signatureHeight = imageDims.height;
        
        // Position at bottom of page, below company name field
        // In PDF-lib, y=0 is at the bottom, so smaller values = closer to bottom
        // Place signature at the very bottom edge to avoid covering content
        const x = 100; // Left margin, same as company name field
        const y = 20; // At the very bottom (20 points from bottom) to avoid covering content

        const pageNumber = pages.length > 1 ? 'second' : 'last';
        console.log(`Drawing signature on ${pageNumber} page at position: x=${x}, y=${y}, width=${signatureWidth}, height=${signatureHeight}`);

        targetPage.drawImage(image, {
          x,
          y,
          width: signatureWidth,
          height: signatureHeight,
        });

        console.log('✅ Signature embedded successfully');
      } catch (error) {
        console.error('❌ Error embedding signature:', error);
        // Throw error instead of silently continuing
        throw new Error(`Failed to embed signature: ${error.message}`);
      }
    } else {
      console.warn('⚠️ No signature image provided, skipping signature embedding');
    }

    // Save the modified PDF
    const pdfBytes = await pdfDoc.save();
    const tmpDir = path.join(__dirname, '../../tmp/pdf');
    const tmpPath = path.join(tmpDir, `nda_${Date.now()}.pdf`);

    if (!fs.existsSync(tmpDir)) {
      fs.mkdirSync(tmpDir, { recursive: true });
    }

    fs.writeFileSync(tmpPath, pdfBytes);
    const images = await this.convertPdfToImages(tmpPath);
    
    // Get the filename from the full path
    const filename = path.basename(tmpPath);
    // Return the relative path that can be served by the static assets server
    // The static assets are served from /temp/ prefix, and the file is in tmp/pdf/
    const relativePdfPath = `/temp/pdf/${filename}`;

    return {
      pdfPath: relativePdfPath,
      fullPath: tmpPath, // Keep full path for internal use if needed
      images,
    };
  } catch (error) {
    console.error('Error filling PDF with visitor info and signature:', error);
    throw new Error(`Failed to fill PDF: ${error.message}`);
  }
}

async convertPdfToImages(pdfPath: string): Promise<string[]> {
  const outputPath = path.join(__dirname, '../../tmp/pdf-images');

  if (!fs.existsSync(outputPath)) {
    fs.mkdirSync(outputPath, { recursive: true });
  }

  try {
    const convert = fromPath(pdfPath, {
      density: 150,
      savePath: outputPath,
      format: 'png',
      width: 800,
      height: 1100,
    });

    const result = await convert.bulk(-1); // convierte todas las páginas
    console.log('PDF to image conversion result:', result);

    // Check what files were actually created
    const files = fs.readdirSync(outputPath);
    console.log('Files created in output directory:', files);

    const imagePaths: string[] = [];
    const imageFilePaths: string[] = []; // Para programar la eliminación

    result.forEach((r, index) => {
      console.log(`Result item ${index}:`, r);
      
      // Generate a meaningful filename with timestamp and page number
      const timestamp = Date.now();
      const filename = `nda_page_${index + 1}_${timestamp}.png`;
      console.log(`Generated filename: ${filename}`);
      
      // Rename the file if it exists with a generic name
      const genericName = r.name || `untitled.${index + 1}.png`;
      const oldPath = path.join(outputPath, genericName);
      const newPath = path.join(outputPath, filename);
      
      if (fs.existsSync(oldPath)) {
        fs.renameSync(oldPath, newPath);
        console.log(`Renamed ${genericName} to ${filename}`);
        
        // Agregar las rutas para programar eliminación
        imagePaths.push(`/pdf-images/${filename}`);
        imageFilePaths.push(newPath);
      }
    });

    // Programar eliminación después de 1 hora
    this.scheduleImageDeletion(imageFilePaths);

    return imagePaths;
  } catch (error) {
    console.error('Error in convertPdfToImages:', error);
    throw error;
  }
}

/**
 * Programa la eliminación de imágenes después de 1 hora
 */
private scheduleImageDeletion(filePaths: string[]): void {
  const oneHourInMs = 60 * 60 * 1000; // 1 hora en milisegundos
  
  setTimeout(() => {
    filePaths.forEach((filePath) => {
      try {
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
          console.log(`✅ Deleted image file after 1 hour: ${filePath}`);
        } else {
          console.log(`⚠️ File not found for deletion: ${filePath}`);
        }
      } catch (error) {
        console.error(`❌ Error deleting file ${filePath}:`, error);
      }
    });
    
    console.log(`🗑️ Cleanup completed for ${filePaths.length} PDF images`);
  }, oneHourInMs);
  
  console.log(`⏰ Scheduled deletion of ${filePaths.length} images in 1 hour`);
}

/**
 * Asegura que todos los directorios necesarios existan
 */
private ensureDirectoriesExist(): void {
  const directories = [
    path.join(__dirname, '../../tmp'),
    path.join(__dirname, '../../tmp/pdf'),
    path.join(__dirname, '../../tmp/pdf-images'),
  ];

  directories.forEach((dir) => {
    if (!fs.existsSync(dir)) {
      try {
        fs.mkdirSync(dir, { recursive: true });
        console.log(`📁 Created directory: ${dir}`);
      } catch (error) {
        console.error(`❌ Error creating directory ${dir}:`, error);
      }
    }
  });
}

/**
 * Limpia imágenes antiguas al iniciar el servicio (más de 1 hora)
 */
private cleanupOldImages(): void {
  const outputPath = path.join(__dirname, '../../tmp/pdf-images');
  
  // Crear el directorio si no existe
  if (!fs.existsSync(outputPath)) {
    try {
      fs.mkdirSync(outputPath, { recursive: true });
      console.log('✨ Created pdf-images directory:', outputPath);
    } catch (error) {
      console.error('❌ Error creating pdf-images directory:', error);
    }
    return;
  }

  try {
    const files = fs.readdirSync(outputPath);
    const oneHourAgo = Date.now() - (60 * 60 * 1000);
    let deletedCount = 0;

    files.forEach((file) => {
      const filePath = path.join(outputPath, file);
      const stats = fs.statSync(filePath);
      
      // Si el archivo es más viejo que 1 hora, eliminarlo
      if (stats.mtime.getTime() < oneHourAgo) {
        try {
          fs.unlinkSync(filePath);
          deletedCount++;
          console.log(`🧹 Cleaned up old image: ${file}`);
        } catch (error) {
          console.error(`❌ Error cleaning up ${file}:`, error);
        }
      }
    });

    if (deletedCount > 0) {
      console.log(`🗑️ Startup cleanup: removed ${deletedCount} old PDF images`);
    } else {
      console.log(`✨ No old PDF images to clean up`);
    }
  } catch (error) {
    console.error('❌ Error during startup cleanup:', error);
  }
}

}
