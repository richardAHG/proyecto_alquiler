import { Module } from '@nestjs/common';
import { EquiposController } from './equipos.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { HelperModule } from 'src/helper/helper.module';
import { EquiposService } from './services/equipos.service';
import { EquiposRepositoryService } from './repositories/equipos.repository.service';
import { CategoriasModule } from '../categorias/categorias.module';

@Module({
  imports: [PrismaModule, HelperModule, CategoriasModule],
  controllers: [EquiposController],
  providers: [EquiposService, EquiposRepositoryService],
  exports: [EquiposService, EquiposRepositoryService],
})
export class EquiposModule {}
