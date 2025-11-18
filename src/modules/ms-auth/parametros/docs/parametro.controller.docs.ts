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
export const ParametroDocs: IControllerDocs = {
  controller: {
    tag: 'parametros',
    description: 'Gestión de parametros',
    path: 'parametros',
  },
};

export function ControllerParametroDocs() {
  return applyDecorators(
    ApiTags(ParametroDocs.controller.tag),
    Controller(ParametroDocs.controller.path),
    UseFilters(GlobalFilter),
    UseGuards(JwtAuthGuard),
  );
}
