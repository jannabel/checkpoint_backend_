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
