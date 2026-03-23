"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NdaService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("src/prisma/prisma.service");
const pdf_lib_1 = require("pdf-lib");
const fs = require("fs");
const dayjs = require("dayjs");
require("dayjs/locale/es");
const pdf2pic_1 = require("pdf2pic");
const path = require("path");
let NdaService = class NdaService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
        this.ensureDirectoriesExist();
        this.cleanupOldImages();
    }
    create(createNdaDto) {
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
    findOne(id) {
        return this.prisma.nDA.findUnique({
            where: { id: id.toString() },
        });
    }
    update(id, updateNdaDto) {
        return this.prisma.nDA.update({
            where: { id: id.toString() },
            data: updateNdaDto,
        });
    }
    remove(id) {
        return this.prisma.nDA.update({
            where: { id: id.toString() },
            data: { isActive: false },
        });
    }
    async fillPdfFromUrl(user) {
        try {
            console.log('Filling PDF for user:', user);
            const url = await this.findActive().then((nda) => nda?.url || '');
            console.log('PDF URL:', url);
            const response = await fetch(url);
            console.log('Response status:', response.status);
            const arrayBuffer = await response.arrayBuffer();
            console.log('ArrayBuffer loaded:', arrayBuffer);
            const pdfDoc = await pdf_lib_1.PDFDocument.load(arrayBuffer);
            console.log('PDF loaded successfully');
            const form = pdfDoc.getForm();
            console.log('Form loaded successfully');
            var date = dayjs();
            form.getTextField('Text1').setText(user.name);
            form.getTextField('Text2').setText(user.documentNumber);
            form.getTextField('Text3').setText(date.format('MMMM DD, YYYY'));
            form.getTextField('Text5').setText(user.company ?? '');
            const fields = form.getFields();
            fields.forEach(field => {
                console.log(`Campo: ${field.getName()}`);
            });
            const pdfBytes = await pdfDoc.save();
            const tmpDir = path.join(__dirname, '../../tmp/pdf');
            const tmpPath = path.join(tmpDir, 'temp.pdf');
            if (!fs.existsSync(tmpDir)) {
                fs.mkdirSync(tmpDir, { recursive: true });
                console.log('Created tmp/pdf directory:', tmpDir);
            }
            fs.writeFileSync(tmpPath, pdfBytes);
            const images = await this.convertPdfToImages(tmpPath);
            fs.unlinkSync(tmpPath);
            return images;
        }
        catch (error) {
            console.error('Error filling PDF:', error);
            throw new Error('Failed to fill PDF');
        }
    }
    async convertPdfToImages(pdfPath) {
        const outputPath = path.join(__dirname, '../../tmp/pdf-images');
        if (!fs.existsSync(outputPath)) {
            fs.mkdirSync(outputPath, { recursive: true });
        }
        try {
            const convert = (0, pdf2pic_1.fromPath)(pdfPath, {
                density: 150,
                savePath: outputPath,
                format: 'png',
                width: 800,
                height: 1100,
            });
            const result = await convert.bulk(-1);
            console.log('PDF to image conversion result:', result);
            const files = fs.readdirSync(outputPath);
            console.log('Files created in output directory:', files);
            const imagePaths = [];
            const imageFilePaths = [];
            result.forEach((r, index) => {
                console.log(`Result item ${index}:`, r);
                const timestamp = Date.now();
                const filename = `nda_page_${index + 1}_${timestamp}.png`;
                console.log(`Generated filename: ${filename}`);
                const genericName = r.name || `untitled.${index + 1}.png`;
                const oldPath = path.join(outputPath, genericName);
                const newPath = path.join(outputPath, filename);
                if (fs.existsSync(oldPath)) {
                    fs.renameSync(oldPath, newPath);
                    console.log(`Renamed ${genericName} to ${filename}`);
                    imagePaths.push(`/pdf-images/${filename}`);
                    imageFilePaths.push(newPath);
                }
            });
            this.scheduleImageDeletion(imageFilePaths);
            return imagePaths;
        }
        catch (error) {
            console.error('Error in convertPdfToImages:', error);
            throw error;
        }
    }
    scheduleImageDeletion(filePaths) {
        const oneHourInMs = 60 * 60 * 1000;
        setTimeout(() => {
            filePaths.forEach((filePath) => {
                try {
                    if (fs.existsSync(filePath)) {
                        fs.unlinkSync(filePath);
                        console.log(`✅ Deleted image file after 1 hour: ${filePath}`);
                    }
                    else {
                        console.log(`⚠️ File not found for deletion: ${filePath}`);
                    }
                }
                catch (error) {
                    console.error(`❌ Error deleting file ${filePath}:`, error);
                }
            });
            console.log(`🗑️ Cleanup completed for ${filePaths.length} PDF images`);
        }, oneHourInMs);
        console.log(`⏰ Scheduled deletion of ${filePaths.length} images in 1 hour`);
    }
    ensureDirectoriesExist() {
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
                }
                catch (error) {
                    console.error(`❌ Error creating directory ${dir}:`, error);
                }
            }
        });
    }
    cleanupOldImages() {
        const outputPath = path.join(__dirname, '../../tmp/pdf-images');
        if (!fs.existsSync(outputPath)) {
            try {
                fs.mkdirSync(outputPath, { recursive: true });
                console.log('✨ Created pdf-images directory:', outputPath);
            }
            catch (error) {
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
                if (stats.mtime.getTime() < oneHourAgo) {
                    try {
                        fs.unlinkSync(filePath);
                        deletedCount++;
                        console.log(`🧹 Cleaned up old image: ${file}`);
                    }
                    catch (error) {
                        console.error(`❌ Error cleaning up ${file}:`, error);
                    }
                }
            });
            if (deletedCount > 0) {
                console.log(`🗑️ Startup cleanup: removed ${deletedCount} old PDF images`);
            }
            else {
                console.log(`✨ No old PDF images to clean up`);
            }
        }
        catch (error) {
            console.error('❌ Error during startup cleanup:', error);
        }
    }
};
exports.NdaService = NdaService;
exports.NdaService = NdaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], NdaService);
//# sourceMappingURL=nda.service.js.map