import { TipoAutorizacionEnum } from 'src/common/enums/swagger.enum';
import { IEndpointDocs } from 'src/common/interfaces/endpoint-docs.interface';
import { PostPersonaCreateBody } from '../dtos';
import { ApiBodyDefault } from 'src/common/constants/docs-functions.const';

const AuthenticationBearer = TipoAutorizacionEnum.JWT_AUTH;

export const PatchPersonaToggle_PersonaDocs: IEndpointDocs = {
  operation: {
    summary: 'Des/Habilitar personas',
    description: 'PatchPersonaToggle - Endpoint para Des/Habilitar personas',
  },
  auth: AuthenticationBearer,
};

export const PatchPersonaUpdate_PersonaDocs: IEndpointDocs = {
  operation: {
    summary: 'Modifcar personas',
    description: 'PatchPersonaUpdate - Endpoint para modificar personas',
  },
  auth: AuthenticationBearer,
};

export const DeletePersonaRemove_PersonaDocs: IEndpointDocs = {
  operation: {
    summary: 'Eliminar personas',
    description: 'DeletePersonaRemove - Endpoint para eliminar personas',
  },
  auth: AuthenticationBearer,
};

export const GetPersonaFindOne_PersonaDocs: IEndpointDocs = {
  operation: {
    summary: 'Ver personas',
    description: 'GetPersonaFindOne - Endpoint para ver personas',
  },
  auth: AuthenticationBearer,
};

export const GetPersonaFindAll_PersonaDocs: IEndpointDocs = {
  operation: {
    summary: 'Listar personas',
    description: 'GetPersonaFindAll - Endpoint para listar personas',
  },
  auth: AuthenticationBearer,
};

export const PostPersonaCreate_PersonaDocs: IEndpointDocs = {
  operation: {
    summary: 'Crear personas',
    description: 'PostPersonaCreate - Endpoint para crear personas',
  },
  auth: AuthenticationBearer,
  body: ApiBodyDefault(PostPersonaCreateBody, 'Cuerpo de la peticion', [
    {
      summary: 'Ejemplo básico',
      value: {},
    },
  ]),
};
