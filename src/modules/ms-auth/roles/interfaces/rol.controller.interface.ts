import { IPaginationDto } from 'src/common/dtos/pagination.dto';
import { IRolDto, IRolDtoUpdate, IRolEntity } from './rol.interface';

export interface IPostRolCreateQuery {}
export interface IPostRolCreateBody extends IRolDto {}
export interface IPostRolCreateResponse {
  id: number;
}
export interface IPostRolCreateParam {}

export interface IGetRolFindAllQuery extends IPaginationDto {
  expand?: string;
  expandRepo?: string[];

  fk_persona_id?: number;

  activo?: boolean;
}
export interface IGetRolFindAllBody {}
export interface IGetRolFindAllResponse extends Partial<IRolEntity> {}
export interface IGetRolFindAllParam {}

export interface IGetRolFindOneQuery {
  expand?: string;
  expandRepo?: string[];

  fk_persona_id?: number;

  activo?: boolean;
}
export interface IGetRolFindOneBody {}
export interface IGetRolFindOneResponse extends Partial<IRolEntity> {}
export interface IGetRolFindOneParam {
  id: number;
}

export interface IDeleteRolRemoveQuery {}
export interface IDeleteRolRemoveBody {}
export interface IDeleteRolRemoveResponse extends Partial<IRolEntity> {}
export interface IDeleteRolRemoveParam {
  id: number;
}

export interface IPatchRolUpdateQuery {}
export interface IPatchRolUpdateBody extends IRolDtoUpdate {}
export interface IPatchRolUpdateResponse extends Partial<IRolEntity> {}
export interface IPatchRolUpdateParam {
  id: number;
}

export interface IPatchRolToggleQuery {}
export interface IPatchRolToggleBody {}
export interface IPatchRolToggleResponse extends Partial<IRolEntity> {}
export interface IPatchRolToggleParam {
  id: number;
}
