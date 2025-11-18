import { ApiTags } from '@nestjs/swagger';
import {
  applyDecorators,
  Controller,
  UseFilters,
  UseGuards,
} from '@nestjs/common';

import { GlobalFilter } from 'src/common/filters/global.filter';
import { IControllerDocs } from 'src/common/interfaces/endpoint-docs.interface';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';

// Documentación Base del Controlador
export const RolDocs: IControllerDocs = {
  controller: {
    tag: 'roles',
    description: 'Gestión de roles',
    path: 'roles',
  },
};

export function ControllerRolDocs() {
  return applyDecorators(
    ApiTags(RolDocs.controller.tag),
    Controller(RolDocs.controller.path),
    UseFilters(GlobalFilter),
    UseGuards(JwtAuthGuard),
  );
}
