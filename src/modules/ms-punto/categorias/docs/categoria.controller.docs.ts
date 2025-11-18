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
export const CategoriaDocs: IControllerDocs = {
  controller: {
    tag: 'categorias',
    description: 'Gestión de categorias',
    path: 'categorias',
  },
};

export function ControllerCategoriaDocs() {
  return applyDecorators(
    ApiTags(CategoriaDocs.controller.tag),
    Controller(CategoriaDocs.controller.path),
    UseFilters(GlobalFilter),
    UseGuards(JwtAuthGuard),
  );
}
