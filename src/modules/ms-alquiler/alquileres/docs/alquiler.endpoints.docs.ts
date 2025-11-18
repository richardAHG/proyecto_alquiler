import { TipoAutorizacionEnum } from 'src/common/enums/swagger.enum';
import { IEndpointDocs } from 'src/common/interfaces/endpoint-docs.interface';
import { PostAlquilerAlquilarBody, PostAlquilerCreateBody } from '../dtos';
import {
  ApiBodyDefault,
  ApiResponseDefault,
} from 'src/common/constants/docs-functions.const';
import { HttpStatus } from '@nestjs/common';
import { PatchAlquilerDevolverBody } from '../dtos/alquiler.controller.dto';

const AuthenticationBearer = TipoAutorizacionEnum.JWT_AUTH;

const PostAlquilerAlquilarMockup: PostAlquilerAlquilarBody = {
  equipos_alquiler: [{ cantidad: 1, equipo_id: 1 }],
  fecha_devolucion: '2025-01-01',
};

const PatchAlquilerDevolverMockup: PatchAlquilerDevolverBody = {
  alquiler_detalle_id: 3,
  cantidad_retornada: 1,
  observacion: 'Todo conforme',
};

export const PatchAlquilerDevolver_AlquilerDocs: IEndpointDocs = {
  operation: {
    summary: 'Devolver alquiler',
    description: 'PatchAlquilerDevolver - Endpoint para Devolver alquiler',
  },
  auth: AuthenticationBearer,
  body: ApiBodyDefault(PatchAlquilerDevolverBody, 'Cuerpo de la peticion', [
    {
      summary: 'Ejemplo básico',
      value: PatchAlquilerDevolverMockup,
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
            id: 3,
            observacion: 'Todo conforme',
            precio: 1,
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
          },
          meta: {
            limit: 1,
            total: 1,
          },
          message: 'Recurso modificado',
        },
      },
    ]),
  },
};

export const PatchAlquilerToggle_AlquilerDocs: IEndpointDocs = {
  operation: {
    summary: 'Des/Habilitar alquileres',
    description: 'PatchAlquilerToggle - Endpoint para Des/Habilitar alquileres',
  },
  auth: AuthenticationBearer,
};

export const PostAlquilerAlquilar_AlquilerDocs: IEndpointDocs = {
  operation: {
    summary: 'Generar alquiler',
    description: 'PostAlquilerAlquilar - Endpoint para Generar alquiler',
  },
  auth: AuthenticationBearer,
  body: ApiBodyDefault(PostAlquilerAlquilarBody, 'Cuerpo de la peticion', [
    {
      summary: 'Ejemplo básico',
      value: PostAlquilerAlquilarMockup,
    },
  ]),
  responses: {
    success: ApiResponseDefault(HttpStatus.OK, 'Respuestas OK', [
      {
        summary: 'Recurso creado',
        value: {
          success: true,
          statusCode: 200,
          data: {
            id: 5,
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

export const PatchAlquilerUpdate_AlquilerDocs: IEndpointDocs = {
  operation: {
    summary: 'Modifcar alquileres',
    description: 'PatchAlquilerUpdate - Endpoint para modificar alquileres',
  },
  auth: AuthenticationBearer,
};

export const DeleteAlquilerRemove_AlquilerDocs: IEndpointDocs = {
  operation: {
    summary: 'Eliminar alquileres',
    description: 'DeleteAlquilerRemove - Endpoint para eliminar alquileres',
  },
  auth: AuthenticationBearer,
};

export const GetAlquilerFindOne_AlquilerDocs: IEndpointDocs = {
  operation: {
    summary: 'Ver alquileres',
    description: 'GetAlquilerFindOne - Endpoint para ver alquileres',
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
            sub_total: '60',
            fk_persona_id: 5,
            p_estado_alquiler_id: 1,
            creado_por: 2,
            modificado_por: null,
            eliminado_por: null,
            creado_en: '2025-11-06T20:52:31.687Z',
            modificado_en: null,
            eliminado_en: null,
            fecha_devolucion: '2025-12-31T00:00:00.000Z',
            activo: true,
            estado: true,
            fecha_resolucion: null,
            especificacion: {
              persona_name: 'ASD',
              persona_documento: null,
              estado_alquiler: 'REGISTRADO',
            },
            detalles: [
              {
                id: 1,
                observacion: 'prueba',
                precio: '12',
                cantidad: 5,
                cantidad_retornada: 2,
                fk_alquiler_id: 1,
                fk_equipo_id: 1,
                creado_por: 2,
                modificado_por: 2,
                eliminado_por: null,
                creado_en: '2025-11-06T20:52:31.780Z',
                modificado_en: '2025-11-06T21:12:30.381Z',
                eliminado_en: null,
                activo: true,
                estado: true,
                equipo: 'prueba',
                categoria: 'MODIF',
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

export const GetAlquilerFindAll_AlquilerDocs: IEndpointDocs = {
  operation: {
    summary: 'Listar alquileres',
    description: 'GetAlquilerFindAll - Endpoint para listar alquileres',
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
              sub_total: '60',
              fk_persona_id: 5,
              p_estado_alquiler_id: 1,
              creado_por: 2,
              modificado_por: null,
              eliminado_por: null,
              creado_en: '2025-11-06T20:52:31.687Z',
              modificado_en: null,
              eliminado_en: null,
              fecha_devolucion: '2025-12-31T00:00:00.000Z',
              activo: true,
              estado: true,
              fecha_resolucion: null,
              especificacion: {
                persona_name: 'ASD',
                persona_documento: null,
                estado_alquiler: 'REGISTRADO',
              },
              detalles: [
                {
                  id: 1,
                  observacion: 'prueba',
                  precio: '12',
                  cantidad: 5,
                  cantidad_retornada: 2,
                  fk_alquiler_id: 1,
                  fk_equipo_id: 1,
                  creado_por: 2,
                  modificado_por: 2,
                  eliminado_por: null,
                  creado_en: '2025-11-06T20:52:31.780Z',
                  modificado_en: '2025-11-06T21:12:30.381Z',
                  eliminado_en: null,
                  activo: true,
                  estado: true,
                  equipo: 'prueba',
                  categoria: 'MODIF',
                },
              ],
            },
            {
              id: 2,
              sub_total: '60',
              fk_persona_id: 5,
              p_estado_alquiler_id: 1,
              creado_por: 2,
              modificado_por: null,
              eliminado_por: null,
              creado_en: '2025-11-06T20:54:49.301Z',
              modificado_en: null,
              eliminado_en: null,
              fecha_devolucion: '2025-12-31T00:00:00.000Z',
              activo: true,
              estado: true,
              fecha_resolucion: null,
              especificacion: {
                persona_name: 'ASD',
                persona_documento: null,
                estado_alquiler: 'REGISTRADO',
              },
              detalles: [
                {
                  id: 2,
                  observacion: null,
                  precio: '12',
                  cantidad: 5,
                  cantidad_retornada: 0,
                  fk_alquiler_id: 2,
                  fk_equipo_id: 1,
                  creado_por: 2,
                  modificado_por: null,
                  eliminado_por: null,
                  creado_en: '2025-11-06T20:54:49.327Z',
                  modificado_en: null,
                  eliminado_en: null,
                  activo: true,
                  estado: true,
                  equipo: 'prueba',
                  categoria: 'MODIF',
                },
              ],
            },
            {
              id: 3,
              sub_total: '1',
              fk_persona_id: 2,
              p_estado_alquiler_id: 1,
              creado_por: 2,
              modificado_por: null,
              eliminado_por: null,
              creado_en: '2025-11-13T19:51:06.615Z',
              modificado_en: null,
              eliminado_en: null,
              fecha_devolucion: '2025-01-01T00:00:00.000Z',
              activo: true,
              estado: true,
              fecha_resolucion: null,
              especificacion: {
                persona_name: 'administrador',
                persona_documento: null,
                estado_alquiler: 'REGISTRADO',
              },
              detalles: [],
            },
            {
              id: 4,
              sub_total: '1',
              fk_persona_id: 2,
              p_estado_alquiler_id: 1,
              creado_por: 2,
              modificado_por: null,
              eliminado_por: null,
              creado_en: '2025-11-13T19:53:14.617Z',
              modificado_en: null,
              eliminado_en: null,
              fecha_devolucion: '2025-01-01T00:00:00.000Z',
              activo: true,
              estado: true,
              fecha_resolucion: null,
              especificacion: {
                persona_name: 'administrador',
                persona_documento: null,
                estado_alquiler: 'REGISTRADO',
              },
              detalles: [],
            },
            {
              id: 5,
              sub_total: '1',
              fk_persona_id: 2,
              p_estado_alquiler_id: 3,
              creado_por: 2,
              modificado_por: null,
              eliminado_por: null,
              creado_en: '2025-11-13T19:54:32.990Z',
              modificado_en: null,
              eliminado_en: null,
              fecha_devolucion: '2025-11-13T00:00:00.000Z',
              activo: true,
              estado: true,
              fecha_resolucion: null,
              especificacion: {
                persona_name: 'administrador',
                persona_documento: null,
                estado_alquiler: 'FINALIZADO',
              },
              detalles: [
                {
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
                  equipo: 'Equipo1',
                  categoria: 'MODIF',
                },
              ],
            },
          ],
          meta: {
            total: 5,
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

export const PostAlquilerCreate_AlquilerDocs: IEndpointDocs = {
  operation: {
    summary: 'Crear alquileres',
    description: 'PostAlquilerCreate - Endpoint para crear alquileres',
  },
  auth: AuthenticationBearer,
  body: ApiBodyDefault(PostAlquilerCreateBody, 'Cuerpo de la peticion', [
    {
      summary: 'Ejemplo básico',
      value: {},
    },
  ]),
};
