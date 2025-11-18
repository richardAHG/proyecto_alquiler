import { Module } from '@nestjs/common';
import { ParametrosController } from './parametros.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { HelperModule } from 'src/helper/helper.module';
import { ParametrosService } from './services/parametros.service';
import { ParametrosRepositoryService } from './repositories/parametros.repository.service';

@Module({
  imports: [PrismaModule, HelperModule],
  controllers: [ParametrosController],
  providers: [ParametrosService, ParametrosRepositoryService],
  exports: [ParametrosService, ParametrosRepositoryService],
})
export class ParametrosModule {}
