import { Module } from '@nestjs/common';
import { AlquileresController } from './alquileres.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { HelperModule } from 'src/helper/helper.module';
import { AlquileresService } from './services/alquileres.service';
import { AlquileresRepositoryService } from './repositories/alquileres.repository.service';
import { ParametrosModule } from 'src/modules/ms-auth/parametros/parametros.module';
import { MantenimientosModule } from 'src/modules/ms-mantenimiento/mantenimientos/mantenimientos.module';
import { EquiposModule } from 'src/modules/ms-punto/equipos/equipos.module';
import { AlquilerDetalleModule } from '../alquiler_detalle/alquiler_detalle.module';

@Module({
  imports: [
    PrismaModule,
    HelperModule,
    ParametrosModule,
    MantenimientosModule,
    EquiposModule,
    AlquilerDetalleModule,
  ],
  controllers: [AlquileresController],
  providers: [AlquileresService, AlquileresRepositoryService],
  exports: [AlquileresService, AlquileresRepositoryService],
})
export class AlquileresModule {}
