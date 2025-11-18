import { IPaginationDto } from 'src/common/dtos/pagination.dto';
import {
  IPersonaRolDto,
  IPersonaRolDtoUpdate,
  IPersonaRolEntity,
} from './persona_rol.interface';

export interface IPostPersonaRolCreateQuery {}
export interface IPostPersonaRolCreateBody extends IPersonaRolDto {}
export interface IPostPersonaRolCreateResponse {
  id: number;
}
export interface IPostPersonaRolCreateParam {}

export interface IGetPersonaRolFindAllQuery extends IPaginationDto {
  expand?: string;
  expandRepo?: string[];

  fk_persona_id?: number;
  fk_rol_id?: number;

  activo?: boolean;
}
export interface IGetPersonaRolFindAllBody {}
export interface IGetPersonaRolFindAllResponse
  extends Partial<IPersonaRolEntity> {}
export interface IGetPersonaRolFindAllParam {}

export interface IGetPersonaRolFindOneQuery {
  expand?: string;
  expandRepo?: string[];

  fk_persona_id?: number;
  fk_rol_id?: number;

  activo?: boolean;
}
export interface IGetPersonaRolFindOneBody {}
export interface IGetPersonaRolFindOneResponse
  extends Partial<IPersonaRolEntity> {}
export interface IGetPersonaRolFindOneParam {
  id: number;
}

export interface IDeletePersonaRolRemoveQuery {}
export interface IDeletePersonaRolRemoveBody {}
export interface IDeletePersonaRolRemoveResponse
  extends Partial<IPersonaRolEntity> {}
export interface IDeletePersonaRolRemoveParam {
  id: number;
}

export interface IPatchPersonaRolUpdateQuery {}
export interface IPatchPersonaRolUpdateBody extends IPersonaRolDtoUpdate {}
export interface IPatchPersonaRolUpdateResponse
  extends Partial<IPersonaRolEntity> {}
export interface IPatchPersonaRolUpdateParam {
  id: number;
}

export interface IPatchPersonaRolToggleQuery {}
export interface IPatchPersonaRolToggleBody {}
export interface IPatchPersonaRolToggleResponse
  extends Partial<IPersonaRolEntity> {}
export interface IPatchPersonaRolToggleParam {
  id: number;
}
