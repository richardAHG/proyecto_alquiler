import { Module } from '@nestjs/common';
import { PersonaRolController } from './persona_rol.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { HelperModule } from 'src/helper/helper.module';
import { PersonaRolService } from './services/persona_rol.service';
import { PersonaRolRepositoryService } from './repositories/persona_rol.repository.service';

@Module({
  imports: [PrismaModule, HelperModule],
  controllers: [PersonaRolController],
  providers: [PersonaRolService, PersonaRolRepositoryService],
  exports: [PersonaRolService, PersonaRolRepositoryService],
})
export class PersonaRolModule {}
