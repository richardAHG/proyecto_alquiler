import { TipoAutorizacionEnum } from 'src/common/enums/swagger.enum';
import { IEndpointDocs } from 'src/common/interfaces/endpoint-docs.interface';
import { PostPersonaRolCreateBody } from '../dtos';
import { ApiBodyDefault } from 'src/common/constants/docs-functions.const';

const AuthenticationBearer = TipoAutorizacionEnum.JWT_AUTH;

export const PatchPersonaRolToggle_PersonaRolDocs: IEndpointDocs = {
  operation: {
    summary: 'Des/Habilitar persona-rol',
    description: 'PatchPersonaRolToggle - Endpoint para Des/Habilitar persona-rol',
  },
  auth: AuthenticationBearer,
};

export const PatchPersonaRolUpdate_PersonaRolDocs: IEndpointDocs = {
  operation: {
    summary: 'Modifcar persona-rol',
    description: 'PatchPersonaRolUpdate - Endpoint para modificar persona-rol',
  },
  auth: AuthenticationBearer,
};

export const DeletePersonaRolRemove_PersonaRolDocs: IEndpointDocs = {
  operation: {
    summary: 'Eliminar persona-rol',
    description: 'DeletePersonaRolRemove - Endpoint para eliminar persona-rol',
  },
  auth: AuthenticationBearer,
};

export const GetPersonaRolFindOne_PersonaRolDocs: IEndpointDocs = {
  operation: {
    summary: 'Ver persona-rol',
    description: 'GetPersonaRolFindOne - Endpoint para ver persona-rol',
  },
  auth: AuthenticationBearer,
};

export const GetPersonaRolFindAll_PersonaRolDocs: IEndpointDocs = {
  operation: {
    summary: 'Listar persona-rol',
    description: 'GetPersonaRolFindAll - Endpoint para listar persona-rol',
  },
  auth: AuthenticationBearer,
};

export const PostPersonaRolCreate_PersonaRolDocs: IEndpointDocs = {
  operation: {
    summary: 'Crear persona-rol',
    description: 'PostPersonaRolCreate - Endpoint para crear persona-rol',
  },
  auth: AuthenticationBearer,
  body: ApiBodyDefault(PostPersonaRolCreateBody, 'Cuerpo de la peticion', [
    {
      summary: 'Ejemplo básico',
      value: {},
    },
  ]),
};
