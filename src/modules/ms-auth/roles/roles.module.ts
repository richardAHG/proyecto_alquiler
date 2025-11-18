import { Module } from '@nestjs/common';
import { RolesController } from './roles.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { HelperModule } from 'src/helper/helper.module';
import { RolesService } from './services/roles.service';
import { RolesRepositoryService } from './repositories/roles.repository.service';

@Module({
  imports: [PrismaModule, HelperModule],
  controllers: [RolesController],
  providers: [RolesService, RolesRepositoryService],
  exports: [RolesService, RolesRepositoryService],
})
export class RolesModule {}
