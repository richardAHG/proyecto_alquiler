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
export const UsuarioDocs: IControllerDocs = {
  controller: {
    tag: 'usuarios',
    description: 'Gestión de usuarios',
    path: 'usuarios',
  },
};

export function ControllerUsuarioDocs() {
  return applyDecorators(
    ApiTags(UsuarioDocs.controller.tag),
    Controller(UsuarioDocs.controller.path),
    UseFilters(GlobalFilter),
    UseGuards(JwtAuthGuard),
  );
}
