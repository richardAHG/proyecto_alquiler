// src/common/services/file-upload.service.ts
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

@Injectable()
export class FileUploadService {
  private readonly uploadsDir = join(process.cwd(), 'uploads');

  constructor() {
    this.ensureUploadsDir();
  }

  private ensureUploadsDir(): void {
    if (!existsSync(this.uploadsDir)) {
      mkdirSync(this.uploadsDir, { recursive: true });
    }
  }

  saveFile(file: Express.Multer.File): string {
    try {
      // Generar nombre único
      const fileExtension = this.getFileExtension(file.originalname);
      const fileName = this.generateUniqueFileName(fileExtension);
      const filePath = join(this.uploadsDir, fileName);

      // Guardar archivo
      writeFileSync(filePath, file.buffer);

      return `uploads/${fileName}`;
    } catch (error) {
      throw new InternalServerErrorException('Error al guardar el archivo');
    }
  }

  private generateUniqueFileName(extension: string): string {
    const timestamp = new Date().getTime();
    const random = Math.random().toString(36).substring(2, 15);
    return `${timestamp}-${random}.${extension}`;
  }

  private getFileExtension(filename: string): string {
    return filename.split('.').pop() || 'bin';
  }

  getFilePath(filename: string): string {
    return join(this.uploadsDir, filename);
  }
}
