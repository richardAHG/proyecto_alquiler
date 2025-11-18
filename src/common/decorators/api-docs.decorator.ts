import { applyDecorators } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';

import { IEndpointDocs } from '../interfaces/endpoint-docs.interface';

export function ApiEndpointDoc(constante: IEndpointDocs) {
  const decorators = [];

  // Querys se documentan desde el propio ApiProperty - @Query()
  // Agregar ApiBody solo si existe
  if (constante.body) {
    decorators.push(ApiBody(constante.body));
  }

  // Agregar ApiOperationExtended solo si existe
  if (constante.operation) {
    decorators.push(ApiOperation(constante.operation));
  }

  if (constante.auth) {
    decorators.push(ApiBearerAuth(constante.auth));
  }

  if (constante.consumes) {
    decorators.push(ApiConsumes(constante.consumes));
  }

  if (constante.params && Object.keys(constante.params).length > 0) {
    decorators.push(
      ...Object.values(constante.params)
        .filter((param) => param)
        .map((param) => ApiParam(param)),
    );
  }

  // Agregar ApiResponse solo si hay respuestas definidas
  if (constante.responses && Object.keys(constante.responses).length > 0) {
    decorators.push(
      ...Object.values(constante.responses)
        .filter((response) => response) // Filtra respuestas undefined/null
        .map((response) => ApiResponse(response)),
    );
  }

  return applyDecorators(...decorators);
}
