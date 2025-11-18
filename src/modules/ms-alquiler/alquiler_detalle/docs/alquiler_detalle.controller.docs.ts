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
export const AlquilerDetalleDocs: IControllerDocs = {
  controller: {
    tag: 'alquiler-detalle',
    description: 'Gestión de alquiler-detalle',
    path: 'alquiler-detalle',
  },
};

export function ControllerAlquilerDetalleDocs() {
  return applyDecorators(
    ApiTags(AlquilerDetalleDocs.controller.tag),
    Controller(AlquilerDetalleDocs.controller.path),
    UseFilters(GlobalFilter),
    UseGuards(JwtAuthGuard),
  );
}
