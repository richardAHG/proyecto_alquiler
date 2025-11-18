import { TipoAutorizacionEnum } from 'src/common/enums/swagger.enum';
import { IEndpointDocs } from 'src/common/interfaces/endpoint-docs.interface';
import { PatchEquipoUpdateBody, PostEquipoCreateBody } from '../dtos';
import {
  ApiBodyDefault,
  ApiResponseDefault,
} from 'src/common/constants/docs-functions.const';
import { HttpStatus } from '@nestjs/common';

const AuthenticationBearer = TipoAutorizacionEnum.JWT_AUTH;

const PatchEquipoUpdateMockup: PatchEquipoUpdateBody = {
  file_file: null,
  fk_categoria_id: 1,
  nombre: 'MODIF',
  orden: 2,
  precio: 12.2,
  stock: 50,
  stock_disponible: 30,
};

const PostEquipoCreateMockup: PostEquipoCreateBody = {
  fk_categoria_id: 1,
  nombre: 'asd',
  precio: 1.2,
  stock: 12,
  stock_disponible: 12,
  file_file: null,
  orden: 12,
};

export const PatchEquipoToggle_EquipoDocs: IEndpointDocs = {
  operation: {
    summary: 'Des/Habilitar equipos',
    description: 'PatchEquipoToggle - Endpoint para Des/Habilitar equipos',
  },
  auth: AuthenticationBearer,
};

export const PatchEquipoUpdate_EquipoDocs: IEndpointDocs = {
  operation: {
    summary: 'Modifcar equipos',
    description: 'PatchEquipoUpdate - Endpoint para modificar equipos',
  },
  auth: AuthenticationBearer,
  consumes: 'multipart/form-data',
  body: ApiBodyDefault(PatchEquipoUpdateBody, 'Cuerpo de la peticion', [
    {
      summary: 'Ejemplo básico',
      value: PatchEquipoUpdateMockup,
    },
  ]),
  responses: {
    success: ApiResponseDefault(HttpStatus.OK, 'Respuestas OK', [
      {
        summary: 'Recurso modificado',
        value: {
          success: true,
          statusCode: 200,
          data: {
            id: 1,
            nombre: 'prueba',
            precio: 1,
            stock: 1,
            stock_disponible: 1,
            orden: 1,
            fk_categoria_id: 1,
            fk_persona_id: null,
            file: 'uploads/1763054493255-ocsjsllydyf.jpg',
            creado_por: 3,
            modificado_por: 2,
            eliminado_por: null,
            creado_en: '2025-11-06T02:52:08.324Z',
            modificado_en: '2025-11-13T17:21:33.258Z',
            eliminado_en: null,
            activo: true,
            estado: true,
          },
          meta: {
            total: 1,
            limit: 1,
            hasNext: false,
            hasPrev: false,
            totalPages: 1,
          },
          message: 'Recurso modificado',
        },
      },
    ]),
  },
};

export const DeleteEquipoRemove_EquipoDocs: IEndpointDocs = {
  operation: {
    summary: 'Eliminar equipos',
    description: 'DeleteEquipoRemove - Endpoint para eliminar equipos',
  },
  auth: AuthenticationBearer,
};

export const GetEquipoFindOne_EquipoDocs: IEndpointDocs = {
  operation: {
    summary: 'Ver equipos',
    description: 'GetEquipoFindOne - Endpoint para ver equipos',
  },
  auth: AuthenticationBearer,
  responses: {
    success: ApiResponseDefault(HttpStatus.OK, 'Respuestas OK', [
      {
        summary: 'Recurso encontrado',
        value: {
          success: true,
          statusCode: 200,
          data: {
            id: 1,
            nombre: 'Equipo1',
            precio: '12',
            stock: 10,
            stock_disponible: 2,
            orden: 1,
            fk_categoria_id: 1,
            fk_persona_id: null,
            file: null,
            creado_por: 3,
            modificado_por: 2,
            eliminado_por: null,
            creado_en: '2025-11-06T02:52:08.324Z',
            modificado_en: '2025-11-06T21:12:30.397Z',
            eliminado_en: null,
            activo: true,
            estado: true,
            detalle: {
              categoria: 'MODIF',
              nro_reservas_total: 2,
            },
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

export const GetEquipoFindAll_EquipoDocs: IEndpointDocs = {
  operation: {
    summary: 'Listar equipos',
    description: 'GetEquipoFindAll - Endpoint para listar equipos',
  },
  auth: AuthenticationBearer,
  responses: {
    success: ApiResponseDefault(HttpStatus.OK, 'Respuestas OK', [
      {
        summary: 'Recursos encontrados',
        value: {
          success: true,
          statusCode: 200,
          data: [
            {
              id: 1,
              nombre: 'Equipo1',
              precio: '12',
              stock: 10,
              stock_disponible: 2,
              orden: 1,
              fk_categoria_id: 1,
              fk_persona_id: null,
              file: null,
              creado_por: 3,
              modificado_por: 2,
              eliminado_por: null,
              creado_en: '2025-11-06T02:52:08.324Z',
              modificado_en: '2025-11-06T21:12:30.397Z',
              eliminado_en: null,
              activo: true,
              estado: true,
              detalle: {
                categoria: 'MODIF',
                nro_reservas_total: 2,
              },
            },
          ],
          meta: {
            total: 5,
            limit: 1,
            offset: 0,
            hasNext: true,
            hasPrev: false,
            totalPages: 5,
          },
          message: 'Recursos encontrados',
        },
      },
    ]),
  },
};

export const PostEquipoCreate_EquipoDocs: IEndpointDocs = {
  operation: {
    summary: 'Crear equipos',
    description: 'PostEquipoCreate - Endpoint para crear equipos',
  },
  auth: AuthenticationBearer,
  consumes: 'multipart/form-data',
  body: ApiBodyDefault(PostEquipoCreateBody, 'Cuerpo de la peticion', [
    {
      summary: 'Ejemplo básico',
      value: PostEquipoCreateMockup,
    },
  ]),
  responses: {
    success: ApiResponseDefault(HttpStatus.OK, 'Respuestas OK', [
      {
        summary: 'Recursos encontrados',
        value: {
          success: true,
          statusCode: 200,
          data: {
            id: 6,
          },
          meta: {
            total: 1,
            limit: 1,
            hasNext: false,
            hasPrev: false,
            totalPages: 1,
          },
          message: 'Recurso creado',
        },
      },
    ]),
  },
};
