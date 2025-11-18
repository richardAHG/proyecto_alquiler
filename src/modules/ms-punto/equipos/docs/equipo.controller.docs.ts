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
export const EquipoDocs: IControllerDocs = {
  controller: {
    tag: 'equipos',
    description: 'Gestión de equipos',
    path: 'equipos',
  },
};

export function ControllerEquipoDocs() {
  return applyDecorators(
    ApiTags(EquipoDocs.controller.tag),
    Controller(EquipoDocs.controller.path),
    UseFilters(GlobalFilter),
    UseGuards(JwtAuthGuard),
  );
}
