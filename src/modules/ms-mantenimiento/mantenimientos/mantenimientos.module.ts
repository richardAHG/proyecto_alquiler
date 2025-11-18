import { Module } from '@nestjs/common';
import { MantenimientosController } from './mantenimientos.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { HelperModule } from 'src/helper/helper.module';
import { MantenimientosRepositoryService } from './repositories/mantenimientos.repository.service';
import { MantenimientosService } from './services/mantenimientos.service';
import { ParametrosModule } from 'src/modules/ms-auth/parametros/parametros.module';
import { EquiposModule } from 'src/modules/ms-punto/equipos/equipos.module';

@Module({
  imports: [PrismaModule, HelperModule, ParametrosModule, EquiposModule],
  controllers: [MantenimientosController],
  providers: [MantenimientosService, MantenimientosRepositoryService],
  exports: [MantenimientosService, MantenimientosRepositoryService],
})
export class MantenimientosModule {}
