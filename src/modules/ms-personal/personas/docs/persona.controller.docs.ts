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
export const PersonaDocs: IControllerDocs = {
  controller: {
    tag: 'personas',
    description: 'Gestión de personas',
    path: 'personas',
  },
};

export function ControllerPersonaDocs() {
  return applyDecorators(
    ApiTags(PersonaDocs.controller.tag),
    Controller(PersonaDocs.controller.path),
    UseFilters(GlobalFilter),
    UseGuards(JwtAuthGuard),
  );
}
