import { TipoAutorizacionEnum } from 'src/common/enums/swagger.enum';
import { IEndpointDocs } from 'src/common/interfaces/endpoint-docs.interface';
import { PostMantenimientoCreateBody } from '../dtos';
import {
  ApiBodyDefault,
  ApiResponseDefault,
} from 'src/common/constants/docs-functions.const';
import { HttpStatus } from '@nestjs/common';

const AuthenticationBearer = TipoAutorizacionEnum.JWT_AUTH;

export const PatchMantenimientoToggle_MantenimientoDocs: IEndpointDocs = {
  operation: {
    summary: 'Des/Habilitar mantenimientos',
    description:
      'PatchMantenimientoToggle - Endpoint para Des/Habilitar mantenimientos',
  },
  auth: AuthenticationBearer,
};

export const PatchMantenimientoUpdate_MantenimientoDocs: IEndpointDocs = {
  operation: {
    summary: 'Modifcar mantenimientos',
    description:
      'PatchMantenimientoUpdate - Endpoint para modificar mantenimientos',
  },
  auth: AuthenticationBearer,
};

export const DeleteMantenimientoRemove_MantenimientoDocs: IEndpointDocs = {
  operation: {
    summary: 'Eliminar mantenimientos',
    description:
      'DeleteMantenimientoRemove - Endpoint para eliminar mantenimientos',
  },
  auth: AuthenticationBearer,
};

export const GetMantenimientoFindOne_MantenimientoDocs: IEndpointDocs = {
  operation: {
    summary: 'Ver mantenimientos',
    description: 'GetMantenimientoFindOne - Endpoint para ver mantenimientos',
  },
  auth: AuthenticationBearer,
  responses: {
    success: ApiResponseDefault(HttpStatus.OK, 'Respuestas OK', [
      {
        summary: 'Recursos encontrados',
        value: {
          success: true,
          statusCode: 200,
          data: {
            id: 1,
            cantidad: 3,
            fk_alquiler_detalle_id: 1,
            fk_equipo_id: 1,
            p_estado_mantenimiento_id: 1,
            creado_por: 2,
            modificado_por: null,
            eliminado_por: null,
            creado_en: '2025-11-06T21:12:30.407Z',
            modificado_en: null,
            eliminado_en: null,
            fecha_resolucion: null,
            activo: true,
            estado: true,
            especificacion: {
              responsable_name: 'administrador',
              responsable_documento: null,
              perdida: '3',
              equipo: 'prueba',
              categoria: 'MODIF',
              estado_alquiler: 'SIN RESOLVER',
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

export const PatchMantenimientoResolver_MantenimientoDocs: IEndpointDocs = {
  operation: {
    summary: 'Resolver mantenimiento',
    description:
      'PatchMantenimientoChangeState - Endpoint para Resolver mantenimiento',
  },
  auth: AuthenticationBearer,
  responses: {
    success: ApiResponseDefault(HttpStatus.OK, 'Respuestas OK', [
      {
        summary: 'Recurso resuelto',
        value: {
          success: true,
          statusCode: 200,
          data: {
            id: 1,
            cantidad: 3,
            fk_alquiler_detalle_id: 1,
            fk_equipo_id: 1,
            p_estado_mantenimiento_id: 2,
            creado_por: 2,
            modificado_por: 2,
            eliminado_por: null,
            creado_en: '2025-11-06T21:12:30.407Z',
            modificado_en: '2025-11-13T21:45:34.193Z',
            eliminado_en: null,
            fecha_resolucion: '2025-11-13T00:00:00.000Z',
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
          message: 'Recurso resuelto',
        },
      },
    ]),
  },
};

export const GetMantenimientoFindAll_MantenimientoDocs: IEndpointDocs = {
  operation: {
    summary: 'Listar mantenimientos',
    description:
      'GetMantenimientoFindAll - Endpoint para listar mantenimientos',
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
              cantidad: 3,
              fk_alquiler_detalle_id: 1,
              fk_equipo_id: 1,
              p_estado_mantenimiento_id: 1,
              creado_por: 2,
              modificado_por: null,
              eliminado_por: null,
              creado_en: '2025-11-06T21:12:30.407Z',
              modificado_en: null,
              eliminado_en: null,
              fecha_resolucion: null,
              activo: true,
              estado: true,
              especificacion: {
                responsable_name: 'administrador',
                responsable_documento: null,
                perdida: '3',
                equipo: 'prueba',
                categoria: 'MODIF',
                estado_alquiler: 'SIN RESOLVER',
              },
            },
          ],
          meta: {
            total: 1,
            hasNext: false,
            hasPrev: false,
            totalPages: null,
          },
          message: 'Recursos encontrados',
        },
      },
    ]),
  },
};

export const PostMantenimientoCreate_MantenimientoDocs: IEndpointDocs = {
  operation: {
    summary: 'Crear mantenimientos',
    description: 'PostMantenimientoCreate - Endpoint para crear mantenimientos',
  },
  auth: AuthenticationBearer,
  body: ApiBodyDefault(PostMantenimientoCreateBody, 'Cuerpo de la peticion', [
    {
      summary: 'Ejemplo básico',
      value: {},
    },
  ]),
};
