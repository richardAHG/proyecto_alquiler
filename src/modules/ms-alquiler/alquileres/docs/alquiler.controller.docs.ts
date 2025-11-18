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
export const AlquilerDocs: IControllerDocs = {
  controller: {
    tag: 'alquileres',
    description: 'Gestión de alquileres',
    path: 'alquileres',
  },
};

export function ControllerAlquilerDocs() {
  return applyDecorators(
    ApiTags(AlquilerDocs.controller.tag),
    Controller(AlquilerDocs.controller.path),
    UseFilters(GlobalFilter),
    UseGuards(JwtAuthGuard),
  );
}
