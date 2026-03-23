import { Controller, Get, Post, Body, Patch, Param, Delete, Res, Query } from '@nestjs/common';
import { NdaService } from './nda.service';
import { CreateNdaDto } from './dto/create-nda.dto';
import { UpdateNdaDto } from './dto/update-nda.dto';
import { Nda } from './entities/nda.entity';
import { Response } from 'express';
import path from 'path';
import * as fs from 'fs';
import { RegisterVisitDto, VisitorDto } from '../visitors/dto/create-visitor.dto';

@Controller('nda')
export class NdaController {
  constructor(private readonly ndaService: NdaService) {}

  @Post()
  create(@Body() createNdaDto: CreateNdaDto) {
    return this.ndaService.create(createNdaDto);
  }

  @Get()
  findAll() {
    return this.ndaService.findAll();
  }

  @Get('active')
  findActive() {
    return this.ndaService.findActive();
  }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.ndaService.findOne(+id);
  // }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNdaDto: UpdateNdaDto) {
    return this.ndaService.update(+id, updateNdaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ndaService.remove(+id);
  }

  @Post('pdf')
  async getPdf(@Body() createVisitorDto: VisitorDto, @Res() res: Response) {
    console.log('Generating PDF for visitor:', createVisitorDto);

    try {
      const imagePaths = await this.ndaService.fillPdfFromUrl(createVisitorDto);
      const nda = await this.ndaService.findActive();
      
      console.log('PDF generated successfully, image paths:', imagePaths);
      
      // Return the image paths as JSON response
      res.setHeader('Content-Type', 'application/json');
      console.log('Returning response with NDA ID:', nda );
      console.log('Returning response with NDA ID:', nda?.id );

      res.json({
        success: true,
        message: 'PDF generated and converted to images successfully',
        data: {
          ndaId: nda?.id,
          imagePaths: imagePaths,
          count: imagePaths.length
        }
      });
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to generate PDF',
        error: error.message
      });
    }
  }

  // @Get('test-pdf/:fullname')
  // async testPdf(@Param('fullname') fullname: string, @Res() res: Response) {
  //   console.log('Testing PDF generation for:', fullname);
  //   try {
  //     // Test the PDF to image conversion with a simple PDF
  //     const testPdfPath = path.join(__dirname, '../../public/nda_complete_1752371905836.pdf');
      
  //     if (!fs.existsSync(testPdfPath)) {
  //       return res.status(404).json({
  //         success: false,
  //         message: 'Test PDF not found'
  //       });
  //     }

  //     const imagePaths = await this.ndaService.convertPdfToImages(testPdfPath);
      
  //     res.json({
  //       success: true,
  //       message: 'Test PDF conversion completed',
  //       data: {
  //         testPdfPath,
  //         imagePaths: imagePaths,
  //         count: imagePaths.length
  //       }
  //     });
  //   } catch (error) {
  //     console.error('Error in test PDF conversion:', error);
  //     res.status(500).json({
  //       success: false,
  //       message: 'Failed to test PDF conversion',
  //       error: error.message
  //     });
  //   }
  // }


}
