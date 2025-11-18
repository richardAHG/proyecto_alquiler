import { Module } from '@nestjs/common';
import { HelperService } from './services/helper.service';
import { HelperController } from './helper.controller';
import { ExpansionService } from './services/expansion.service';
import { FileUploadService } from './services/file-upload.service';

@Module({
  imports: [],
  controllers: [HelperController],
  providers: [HelperService, ExpansionService, FileUploadService],
  exports: [HelperService, ExpansionService, FileUploadService],
})
export class HelperModule {}
