import { IPaginationDto } from 'src/common/dtos/pagination.dto';
import {
  IUsuarioDto,
  IUsuarioDtoUpdate,
  IUsuarioEntity,
} from './usuario.interface';

export interface IPostUsuarioCreateQuery {}
export interface IPostUsuarioCreateBody extends IUsuarioDto {}
export interface IPostUsuarioCreateResponse {
  id: number;
}
export interface IPostUsuarioCreateParam {}

export interface IGetUsuarioFindAllQuery extends IPaginationDto {
  expand?: string;
  expandRepo?: string[];

  p_codigo_pais_id?: number;
  fk_persona_id?: number;

  activo?: boolean;
}
export interface IGetUsuarioFindAllBody {}
export interface IGetUsuarioFindAllResponse extends Partial<IUsuarioEntity> {}
export interface IGetUsuarioFindAllParam {}

export interface IGetUsuarioFindOneQuery {
  expand?: string;
  expandRepo?: string[];

  p_codigo_pais_id?: number;
  fk_persona_id?: number;

  activo?: boolean;
}
export interface IGetUsuarioFindOneBody {}
export interface IGetUsuarioFindOneResponse extends Partial<IUsuarioEntity> {}
export interface IGetUsuarioFindOneParam {
  id: number;
}

export interface IDeleteUsuarioRemoveQuery {}
export interface IDeleteUsuarioRemoveBody {}
export interface IDeleteUsuarioRemoveResponse extends Partial<IUsuarioEntity> {}
export interface IDeleteUsuarioRemoveParam {
  id: number;
}

export interface IPatchUsuarioUpdateQuery {}
export interface IPatchUsuarioUpdateBody extends IUsuarioDtoUpdate {
  nombre?: string;
  correo?: string;
  direccion?: string;
}
export interface IPatchUsuarioUpdateResponse extends Partial<IUsuarioEntity> {}
export interface IPatchUsuarioUpdateParam {
  id: number;
}

export interface IPatchUsuarioToggleQuery {}
export interface IPatchUsuarioToggleBody {}
export interface IPatchUsuarioToggleResponse extends Partial<IUsuarioEntity> {}
export interface IPatchUsuarioToggleParam {
  id: number;
}

export interface IPostUsuarioSigninQuery {}
export interface IPostUsuarioSigninBody {
  usuario: string;
  password: string;
  rol_id: number;
}
export interface IPostUsuarioSigninResponse {
  tk: string;
}
export interface IPostUsuarioSigninParam {}

export interface IPostUsuarioCambiarMiContrasenaQuery {}
export interface IPostUsuarioCambiarMiContrasenaBody {
  password: string;
}
export interface IPostUsuarioCambiarMiContrasenaResponse {
  id: number;
}
export interface IPostUsuarioCambiarMiContrasenaParam {}

export interface IPostUsuarioCambioContrasenaQuery {}
export interface IPostUsuarioCambioContrasenaBody {
  password: string;
}
export interface IPostUsuarioCambioContrasenaResponse {
  id: number;
}
export interface IPostUsuarioCambioContrasenaParam {
  id: number;
}

export interface IGetUsuarioInfoQuery {}
export interface IGetUsuarioInfoBody {}
export interface IGetUsuarioInfoResponse {
  nombre_completo: string;
  usuario_id: number;
}
export interface IGetUsuarioInfoParam {}

export interface IPostUsuarioSignUpQuery {}
export interface IPostUsuarioSignUpBody {
  usuario: string;
  password: string;
  nombre: string;
}
export interface IPostUsuarioSignUpResponse {
  id: number;
}
export interface IPostUsuarioSignUpParam {}
