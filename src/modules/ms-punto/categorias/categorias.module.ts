import { Module } from '@nestjs/common';
import { CategoriasController } from './categorias.controller';
import { CategoriasService } from './services/categorias.service';
import { CategoriasRepositoryService } from './repositories/categorias.repository.service';
import { HelperModule } from 'src/helper/helper.module';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule, HelperModule],
  controllers: [CategoriasController],
  providers: [CategoriasService, CategoriasRepositoryService],
  exports: [CategoriasService, CategoriasRepositoryService],
})
export class CategoriasModule {}
