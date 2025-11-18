import { IPaginationDto } from 'src/common/dtos/pagination.dto';
import {
  IPersonaDto,
  IPersonaDtoUpdate,
  IPersonaEntity,
} from './persona.interface';

export interface IPostPersonaCreateQuery {}
export interface IPostPersonaCreateBody extends IPersonaDto {}
export interface IPostPersonaCreateResponse {
  id: number;
}
export interface IPostPersonaCreateParam {}

export interface IGetPersonaFindAllQuery extends IPaginationDto {
  expand?: string;
  expandRepo?: string[];

  nombre?: string;

  p_documento_id?: number;

  activo?: boolean;
}
export interface IGetPersonaFindAllBody {}
export interface IGetPersonaFindAllResponse extends Partial<IPersonaEntity> {}
export interface IGetPersonaFindAllParam {}

export interface IGetPersonaFindOneQuery {
  expand?: string;
  expandRepo?: string[];

  nombre?: string;

  p_documento_id?: number;

  activo?: boolean;
}
export interface IGetPersonaFindOneBody {}
export interface IGetPersonaFindOneResponse extends Partial<IPersonaEntity> {}
export interface IGetPersonaFindOneParam {
  id: number;
}

export interface IDeletePersonaRemoveQuery {}
export interface IDeletePersonaRemoveBody {}
export interface IDeletePersonaRemoveResponse extends Partial<IPersonaEntity> {}
export interface IDeletePersonaRemoveParam {
  id: number;
}

export interface IPatchPersonaUpdateQuery {}
export interface IPatchPersonaUpdateBody extends IPersonaDtoUpdate {}
export interface IPatchPersonaUpdateResponse extends Partial<IPersonaEntity> {}
export interface IPatchPersonaUpdateParam {
  id: number;
}

export interface IPatchPersonaToggleQuery {}
export interface IPatchPersonaToggleBody {}
export interface IPatchPersonaToggleResponse extends Partial<IPersonaEntity> {}
export interface IPatchPersonaToggleParam {
  id: number;
}
