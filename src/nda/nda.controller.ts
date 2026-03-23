import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpException, HttpStatus } from '@nestjs/common';
import { NdaService } from './nda.service';
import { CreateNdaDto } from './dto/create-nda.dto';
import { UpdateNdaDto } from './dto/update-nda.dto';
import { Response } from 'express';
import { VisitorDto } from '../visitors/dto/create-visitor.dto';
import { VisitorsService } from '../visitors/visitors.service';

@Controller('nda')
export class NdaController {
  constructor(
    private readonly ndaService: NdaService,
    private readonly visitorsService: VisitorsService,
  ) {}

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

  @Get('pdf/entry/:id')
  async getPdfByEntryId(@Param('id') id: string) {
    // Get visitor entry by ID (each visit can have its own NDA and signature)
    const entry = await this.visitorsService.getEntryById(id);
    console.log('Visitor entry found:', entry);

    if (!entry) {
      throw new HttpException('Visitor entry not found', HttpStatus.NOT_FOUND);
    }

    if (!entry.visitor) {
      throw new HttpException('Visitor not found for this entry', HttpStatus.NOT_FOUND);
    }

    // Generate PDF with visitor info and signature from this specific entry
    const result = await this.ndaService.fillPdfWithVisitorInfoAndSignature(
      entry.visitor.name,
      entry.visitor.documentId || '',
      entry.visitor.company || '',
      entry.signatureImage ? entry.signatureImage : undefined,
      entry.nda?.url || undefined,
    );

    // Return the image paths as JSON response
    return {
      success: true,
      message: 'PDF generated with visitor info and signature successfully',
      data: {
        entryId: entry.id,
        visitorId: entry.visitor.id,
        visitorName: entry.visitor.name,
        pdfPath: result.pdfPath,
        imagePaths: result.images,
        count: result.images.length,
      },
    };
  }

  @Post('pdf')
  async getPdf(@Body() createVisitorDto: VisitorDto, @Res() res: Response) {
    try {
      const imagePaths = await this.ndaService.fillPdfFromUrl(createVisitorDto);
      const nda = await this.ndaService.findActive(); 
      // Return the image paths as JSON response
      res.setHeader('Content-Type', 'application/json'); 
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

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNdaDto: UpdateNdaDto) {
    return this.ndaService.update(+id, updateNdaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ndaService.remove(+id);
  }

}
