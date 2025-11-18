import { TipoAutorizacionEnum } from 'src/common/enums/swagger.enum';
import { IEndpointDocs } from 'src/common/interfaces/endpoint-docs.interface';
import {
  PatchUsuarioUpdateBody,
  PostUsuarioCambiarMiContrasenaBody,
  PostUsuarioCambioContrasenaBody,
  PostUsuarioCreateBody,
  PostUsuarioSigninBody,
  PostUsuarioSignUpBody,
} from '../dtos';
import {
  ApiBodyDefault,
  ApiResponseDefault,
} from 'src/common/constants/docs-functions.const';
import { HttpStatus } from '@nestjs/common';
import { GlobalRolEnum } from 'src/helper/enums/global_rol.enum';

const AuthenticationBearer = TipoAutorizacionEnum.JWT_AUTH;

const PostUsuarioSignUpMockup: PostUsuarioSignUpBody = {
  nombre: 'CLIENTE',
  password: 'PASSWORD',
  usuario: 'NOMBRE_USUARIO',
};

const PostUsuarioSigninClienteckup: PostUsuarioSigninBody = {
  usuario: 'NOMBRE_USUARIO',
  password: 'NEW_PASSWORD',
  rol_id: GlobalRolEnum.CLIENTE,
};

const PostUsuarioSigninAdminckup: PostUsuarioSigninBody = {
  usuario: 'administrador@gmail.com',
  password: 'admin',
  rol_id: GlobalRolEnum.ADMINISTRADOR,
};

const PostUsuarioCambioContrasenaMockup: PostUsuarioCambioContrasenaBody = {
  password: 'NEW_PASSWORD',
};

const PatchUsuarioUpdateUserMockup: PatchUsuarioUpdateBody = {
  correo: 'ASD@gmail.com',
  direccion: 'ASD',
  nombre: 'ASD',
  telefono: '123123123',
};

export const PatchUsuarioToggle_UsuarioDocs: IEndpointDocs = {
  operation: {
    summary: 'Des/Habilitar usuarios',
    description: 'PatchUsuarioToggle - Endpoint para Des/Habilitar usuarios',
  },
  auth: AuthenticationBearer,
};

export const PatchUsuarioUpdateUser_UsuarioDocs: IEndpointDocs = {
  operation: {
    summary: 'Modifcar usuario logueado',
    description:
      'PatchUsuarioUpdate - Endpoint para modificar usuario logueado',
  },
  auth: AuthenticationBearer,
  body: ApiBodyDefault(
    PatchUsuarioUpdateBody,
    'Body para modificar datos de usuario logueado',
    [
      {
        summary: 'Ejemplo básico',
        value: PatchUsuarioUpdateUserMockup,
      },
    ],
  ),
  responses: {
    success: ApiResponseDefault(HttpStatus.OK, 'Respuestas OK', [
      {
        summary: 'Respuesta obtenida',
        value: {
          success: true,
          statusCode: 200,
          data: true,
          meta: {
            total: 1,
            limit: 1,
          },
          message: 'Recurso modificado',
        },
      },
    ]),
  },
};

export const DeleteUsuarioRemove_UsuarioDocs: IEndpointDocs = {
  operation: {
    summary: 'Eliminar usuarios',
    description: 'DeleteUsuarioRemove - Endpoint para eliminar usuarios',
  },
  auth: AuthenticationBearer,
};

export const GetUsuarioFindOne_UsuarioDocs: IEndpointDocs = {
  operation: {
    summary: 'Ver usuarios',
    description: 'GetUsuarioFindOne - Endpoint para ver usuarios',
  },
  auth: AuthenticationBearer,
};

export const GetUsuarioFindAll_UsuarioDocs: IEndpointDocs = {
  operation: {
    summary: 'Listar usuarios',
    description: 'GetUsuarioFindAll - Endpoint para listar usuarios',
  },
  auth: AuthenticationBearer,
};

export const PostUsuarioCreate_UsuarioDocs: IEndpointDocs = {
  operation: {
    summary: 'Crear usuarios',
    description: 'PostUsuarioCreate - Endpoint para crear usuarios',
  },
  auth: AuthenticationBearer,
  body: ApiBodyDefault(PostUsuarioCreateBody, 'Cuerpo de la peticion', [
    {
      summary: 'Ejemplo básico',
      value: {},
    },
  ]),
};

export const PostUsuarioSignUp_UsuarioDocs: IEndpointDocs = {
  operation: {
    summary: 'Registro de cliente',
    description:
      'PostUsuarioRegistroPropietario - Endpoint para Registro de cliente',
  },
  body: ApiBodyDefault(PostUsuarioSignUpBody, 'Body para registro de cliente', [
    {
      summary: 'Registro cliente',
      value: PostUsuarioSignUpMockup,
    },
  ]),
  responses: {
    success: ApiResponseDefault(HttpStatus.OK, 'Respuestas OK', [
      {
        summary: 'Registro exitoso',
        value: {
          success: true,
          statusCode: 200,
          data: {
            id: 5,
          },
          meta: {
            limit: 1,
            total: 1,
          },
          message: 'Registro exitoso',
        },
      },
    ]),
  },
};

export const PostUsuarioSignin_UsuarioDocs: IEndpointDocs = {
  operation: {
    summary: 'Autenticar usuario',
    description: 'PostUsuarioSignin - Endpoint para Autenticar usuario',
  },
  responses: {
    success: ApiResponseDefault(HttpStatus.OK, 'Respuestas OK', [
      {
        summary: 'Respuesta obtenida',
        value: {
          success: true,
          statusCode: 200,
          data: '[HIDDEN_TOKEN]',
          meta: {
            total: 1,
            limit: 1,
          },
          message: 'Autenticacion exitosa',
        },
      },
    ]),
  },
  body: ApiBodyDefault(PostUsuarioSigninBody, 'Body para iniciar sesion', [
    {
      summary: 'Inicio de sesion cliente',
      value: PostUsuarioSigninClienteckup,
    },
    {
      summary: 'Inicio de sesion admin',
      value: PostUsuarioSigninAdminckup,
    },
  ]),
};

export const PatchUsuarioCambiarMiContrasena_UsuarioDocs: IEndpointDocs = {
  operation: {
    summary: 'Cambiar contraseña usuario logueado',
    description:
      'PatchUsuarioCambiarMiContrasena - Endpoint para Cambiar contraseña usuario logueado',
  },
  auth: AuthenticationBearer,
  body: ApiBodyDefault(
    PostUsuarioCambiarMiContrasenaBody,
    'Body para cambiar contraseña de usuario logueado',
    [
      {
        summary: 'Ejemplo básico',
        value: PostUsuarioCambioContrasenaMockup,
      },
    ],
  ),
  responses: {
    success: ApiResponseDefault(HttpStatus.OK, 'Respuestas OK', [
      {
        summary: 'Respuesta obtenida',
        value: {
          success: true,
          statusCode: 200,
          data: {
            id: 5,
          },
          meta: {
            limit: 1,
            total: 1,
          },
          message: 'Password modificado',
        },
      },
    ]),
  },
};

export const GetUsuarioInfo_UsuarioDocs: IEndpointDocs = {
  operation: {
    summary: 'Obtener info del usuario logueado',
    description:
      'GetUsuarioInfo - Endpoint para Obtener info del usuario logueado',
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
            usuario_id: 5,
            nombre_completo: 'CLIENTE',
          },
          meta: {
            total: 1,
            limit: 1,
          },
          message: 'Recurso encontrado',
        },
      },
    ]),
  },
};
