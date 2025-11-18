import { TipoAutorizacionEnum } from 'src/common/enums/swagger.enum';
import { IEndpointDocs } from 'src/common/interfaces/endpoint-docs.interface';
import { PostRolCreateBody } from '../dtos';
import {
  ApiBodyDefault,
  ApiResponseDefault,
} from 'src/common/constants/docs-functions.const';
import { HttpStatus } from '@nestjs/common';

const AuthenticationBearer = TipoAutorizacionEnum.JWT_AUTH;

export const PatchRolToggle_RolDocs: IEndpointDocs = {
  operation: {
    summary: 'Des/Habilitar roles',
    description: 'PatchRolToggle - Endpoint para Des/Habilitar roles',
  },
  auth: AuthenticationBearer,
};

export const PatchRolUpdate_RolDocs: IEndpointDocs = {
  operation: {
    summary: 'Modifcar roles',
    description: 'PatchRolUpdate - Endpoint para modificar roles',
  },
  auth: AuthenticationBearer,
};

export const DeleteRolRemove_RolDocs: IEndpointDocs = {
  operation: {
    summary: 'Eliminar roles',
    description: 'DeleteRolRemove - Endpoint para eliminar roles',
  },
  auth: AuthenticationBearer,
};

export const GetRolFindOne_RolDocs: IEndpointDocs = {
  operation: {
    summary: 'Ver clientes con reserva',
    description: 'GetRolFindOne - Endpoint para ver clientes con reserva',
  },
  auth: AuthenticationBearer,
  responses: {
    success: ApiResponseDefault(HttpStatus.OK, 'Respuestas OK', [
      {
        summary: 'Respuesta obtenida',
        value: {
          success: true,
          statusCode: 200,
          data: {
            id: 2,
            nombre: 'CLIENTE',
            fk_persona_id: null,
            creado_por: null,
            modificado_por: null,
            eliminado_por: null,
            creado_en: null,
            modificado_en: null,
            eliminado_en: null,
            activo: true,
            estado: true,
            personas_reservas: [
              {
                nombre: 'prueba',
                correo: null,
                nro_reservas: null,
              },
              {
                nombre: 'Prueba',
                correo: null,
                nro_reservas: null,
              },
              {
                nombre: 'prueba',
                correo: null,
                nro_reservas: null,
              },
              {
                nombre: 'ASD',
                correo: 'ASD@gmail.com',
                nro_reservas: 2,
              },
            ],
          },
          meta: {
            total: 1,
            limit: 1,
            hasNext: false,
            hasPrev: false,
            totalPages: 1,
          },
          message: 'Recurso encontrado',
        },
      },
    ]),
  },
};

export const GetRolFindAll_RolDocs: IEndpointDocs = {
  operation: {
    summary: 'Listar roles',
    description: 'GetRolFindAll - Endpoint para listar roles',
  },
  auth: AuthenticationBearer,
};

export const PostRolCreate_RolDocs: IEndpointDocs = {
  operation: {
    summary: 'Crear roles',
    description: 'PostRolCreate - Endpoint para crear roles',
  },
  auth: AuthenticationBearer,
  body: ApiBodyDefault(PostRolCreateBody, 'Cuerpo de la peticion', [
    {
      summary: 'Ejemplo básico',
      value: {},
    },
  ]),
};
