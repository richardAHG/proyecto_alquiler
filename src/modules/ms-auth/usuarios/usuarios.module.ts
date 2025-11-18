import { Module } from '@nestjs/common';
import { UsuariosController } from './usuarios.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { HelperModule } from 'src/helper/helper.module';
import { UsuariosService } from './services/usuarios.service';
import { UsuariosRepositoryService } from './repositories/usuarios.repository.service';
import { PersonasModule } from 'src/modules/ms-personal/personas/personas.module';
import { PersonaRolModule } from '../persona_rol/persona_rol.module';
import { UsuariosQueryService } from './services/usuarios-query.service';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { AppJWTConfiguration } from 'src/common/constants/jwt-configuration.const';
import { JwtStrategyService } from './services/jwt-strategy.service';

@Module({
  imports: [
    PrismaModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: AppJWTConfiguration,
    }),
    HelperModule,
    PersonasModule,
    PersonaRolModule,
  ],
  controllers: [UsuariosController],
  providers: [
    UsuariosService,
    UsuariosRepositoryService,
    UsuariosQueryService,
    JwtStrategyService,
  ],
  exports: [
    JwtModule,
    PassportModule,
    UsuariosService,
    UsuariosRepositoryService,
    UsuariosQueryService,
    JwtStrategyService,
  ],
})
export class UsuariosModule {}
