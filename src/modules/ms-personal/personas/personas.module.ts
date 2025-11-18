import { Module } from '@nestjs/common';
import { PersonasController } from './personas.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { HelperModule } from 'src/helper/helper.module';
import { PersonasService } from './services/personas.service';
import { ParametrosModule } from 'src/modules/ms-auth/parametros/parametros.module';
import { PersonasRepositoryService } from './repositories/personas.repository.service';

@Module({
  imports: [PrismaModule, HelperModule, ParametrosModule],
  controllers: [PersonasController],
  providers: [PersonasService, PersonasRepositoryService],
  exports: [PersonasService, PersonasRepositoryService],
})
export class PersonasModule {}
