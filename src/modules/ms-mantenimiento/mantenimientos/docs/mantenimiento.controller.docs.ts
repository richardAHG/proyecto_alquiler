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
export const MantenimientoDocs: IControllerDocs = {
  controller: {
    tag: 'mantenimientos',
    description: 'Gestión de mantenimientos',
    path: 'mantenimientos',
  },
};

export function ControllerMantenimientoDocs() {
  return applyDecorators(
    ApiTags(MantenimientoDocs.controller.tag),
    Controller(MantenimientoDocs.controller.path),
    UseFilters(GlobalFilter),
    UseGuards(JwtAuthGuard),
  );
}
