import { TipoAutorizacionEnum } from 'src/common/enums/swagger.enum';
import { IEndpointDocs } from 'src/common/interfaces/endpoint-docs.interface';
import { PostAlquilerDetalleCreateBody } from '../dtos';
import {
  ApiBodyDefault,
  ApiResponseDefault,
} from 'src/common/constants/docs-functions.const';
import { HttpStatus } from '@nestjs/common';

const AuthenticationBearer = TipoAutorizacionEnum.JWT_AUTH;

export const PatchAlquilerDetalleToggle_AlquilerDetalleDocs: IEndpointDocs = {
  operation: {
    summary: 'Des/Habilitar alquiler-detalle',
    description:
      'PatchAlquilerDetalleToggle - Endpoint para Des/Habilitar alquiler-detalle',
  },
  auth: AuthenticationBearer,
};

export const PatchAlquilerDetalleUpdate_AlquilerDetalleDocs: IEndpointDocs = {
  operation: {
    summary: 'Modifcar alquiler-detalle',
    description:
      'PatchAlquilerDetalleUpdate - Endpoint para modificar alquiler-detalle',
  },
  auth: AuthenticationBearer,
};

export const DeleteAlquilerDetalleRemove_AlquilerDetalleDocs: IEndpointDocs = {
  operation: {
    summary: 'Eliminar alquiler-detalle',
    description:
      'DeleteAlquilerDetalleRemove - Endpoint para eliminar alquiler-detalle',
  },
  auth: AuthenticationBearer,
};

export const GetAlquilerDetalleFindOne_AlquilerDetalleDocs: IEndpointDocs = {
  operation: {
    summary: 'Ver alquiler-detalle',
    description:
      'GetAlquilerDetalleFindOne - Endpoint para ver alquiler-detalle',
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
            id: 3,
            observacion: 'Todo conforme',
            precio: '1',
            cantidad: 1,
            cantidad_retornada: 1,
            fk_alquiler_id: 5,
            fk_equipo_id: 3,
            creado_por: 2,
            modificado_por: 2,
            eliminado_por: null,
            creado_en: '2025-11-13T19:54:33.002Z',
            modificado_en: '2025-11-13T20:10:10.170Z',
            eliminado_en: null,
            activo: true,
            estado: true,
            especificacion: {
              sub_total: '1',
              persona_name: 'administrador',
              persona_documento: null,
              estado_alquiler: 'FINALIZADO',
              equipo: 'Equipo1',
              categoria: 'MODIF',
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

export const GetAlquilerDetalleFindAll_AlquilerDetalleDocs: IEndpointDocs = {
  operation: {
    summary: 'Listar alquiler-detalle',
    description:
      'GetAlquilerDetalleFindAll - Endpoint para listar alquiler-detalle',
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
            id: 3,
            observacion: 'Todo conforme',
            precio: '1',
            cantidad: 1,
            cantidad_retornada: 1,
            fk_alquiler_id: 5,
            fk_equipo_id: 3,
            creado_por: 2,
            modificado_por: 2,
            eliminado_por: null,
            creado_en: '2025-11-13T19:54:33.002Z',
            modificado_en: '2025-11-13T20:10:10.170Z',
            eliminado_en: null,
            activo: true,
            estado: true,
            especificacion: {
              sub_total: '1',
              persona_name: 'administrador',
              persona_documento: null,
              estado_alquiler: 'FINALIZADO',
              equipo: 'Equipo1',
              categoria: 'MODIF',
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

export const PostAlquilerDetalleCreate_AlquilerDetalleDocs: IEndpointDocs = {
  operation: {
    summary: 'Crear alquiler-detalle',
    description:
      'PostAlquilerDetalleCreate - Endpoint para crear alquiler-detalle',
  },
  auth: AuthenticationBearer,
  body: ApiBodyDefault(PostAlquilerDetalleCreateBody, 'Cuerpo de la peticion', [
    {
      summary: 'Ejemplo básico',
      value: {},
    },
  ]),
};
