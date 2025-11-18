import { Module } from '@nestjs/common';
import { AlquilerDetalleController } from './alquiler_detalle.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { HelperModule } from 'src/helper/helper.module';
import { AlquilerDetalleService } from './services/alquiler_detalle.service';
import { AlquilerDetalleRepositoryService } from './repositories/alquiler_detalle.repository.service';
import { EquiposModule } from 'src/modules/ms-punto/equipos/equipos.module';

@Module({
  imports: [PrismaModule, HelperModule, EquiposModule],
  controllers: [AlquilerDetalleController],
  providers: [AlquilerDetalleService, AlquilerDetalleRepositoryService],
  exports: [AlquilerDetalleService, AlquilerDetalleRepositoryService],
})
export class AlquilerDetalleModule {}
