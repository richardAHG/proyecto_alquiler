import { TipoAutorizacionEnum } from 'src/common/enums/swagger.enum';
import { IEndpointDocs } from 'src/common/interfaces/endpoint-docs.interface';
import { PostParametroCreateBody } from '../dtos';
import { ApiBodyDefault } from 'src/common/constants/docs-functions.const';

const AuthenticationBearer = TipoAutorizacionEnum.JWT_AUTH;

export const PatchParametroToggle_ParametroDocs: IEndpointDocs = {
  operation: {
    summary: 'Des/Habilitar parametros',
    description:
      'PatchParametroToggle - Endpoint para Des/Habilitar parametros',
  },
  auth: AuthenticationBearer,
};

export const PatchParametroUpdate_ParametroDocs: IEndpointDocs = {
  operation: {
    summary: 'Modifcar parametros',
    description: 'PatchParametroUpdate - Endpoint para modificar parametros',
  },
  auth: AuthenticationBearer,
};

export const DeleteParametroRemove_ParametroDocs: IEndpointDocs = {
  operation: {
    summary: 'Eliminar parametros',
    description: 'DeleteParametroRemove - Endpoint para eliminar parametros',
  },
  auth: AuthenticationBearer,
};

export const GetParametroFindOne_ParametroDocs: IEndpointDocs = {
  operation: {
    summary: 'Ver parametros',
    description: 'GetParametroFindOne - Endpoint para ver parametros',
  },
  auth: AuthenticationBearer,
};

export const GetParametroFindAll_ParametroDocs: IEndpointDocs = {
  operation: {
    summary: 'Listar parametros',
    description: 'GetParametroFindAll - Endpoint para listar parametros',
  },
  auth: AuthenticationBearer,
};

export const PostParametroCreate_ParametroDocs: IEndpointDocs = {
  operation: {
    summary: 'Crear parametros',
    description: 'PostParametroCreate - Endpoint para crear parametros',
  },
  auth: AuthenticationBearer,
  body: ApiBodyDefault(PostParametroCreateBody, 'Cuerpo de la peticion', [
    {
      summary: 'Ejemplo básico',
      value: {},
    },
  ]),
};
