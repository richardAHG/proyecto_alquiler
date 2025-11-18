import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';

import { AppEnvConfiguration } from 'src/common/constants/app-configuration.const';
import { PrismaModule } from 'src/prisma/prisma.module';
import { HelperModule } from 'src/helper/helper.module';
import { CategoriasModule } from 'src/modules/ms-punto/categorias/categorias.module';
import { EquiposModule } from 'src/modules/ms-punto/equipos/equipos.module';
import { ParametrosModule } from 'src/modules/ms-auth/parametros/parametros.module';
import { RolesModule } from 'src/modules/ms-auth/roles/roles.module';
import { MantenimientosModule } from 'src/modules/ms-mantenimiento/mantenimientos/mantenimientos.module';
import { AlquileresModule } from 'src/modules/ms-alquiler/alquileres/alquileres.module';
import { UsuariosModule } from 'src/modules/ms-auth/usuarios/usuarios.module';
import { PersonasModule } from 'src/modules/ms-personal/personas/personas.module';
import { AgentModule } from 'src/agent/agent.module';

@Module({
  imports: [
    ConfigModule.forRoot(AppEnvConfiguration),
    UsuariosModule,
    PrismaModule,
    HelperModule,
    CategoriasModule,
    EquiposModule,
    ParametrosModule,
    RolesModule,
    MantenimientosModule,
    AlquileresModule,
    PersonasModule,
    AgentModule,
  ],
  providers: [],
})
export class AppModule {}
