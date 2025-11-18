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
export const PersonaRolDocs: IControllerDocs = {
  controller: {
    tag: 'persona-rol',
    description: 'Gestión de persona-rol',
    path: 'persona-rol',
  },
};

export function ControllerPersonaRolDocs() {
  return applyDecorators(
    ApiTags(PersonaRolDocs.controller.tag),
    Controller(PersonaRolDocs.controller.path),
    UseFilters(GlobalFilter),
    UseGuards(JwtAuthGuard),
  );
}
