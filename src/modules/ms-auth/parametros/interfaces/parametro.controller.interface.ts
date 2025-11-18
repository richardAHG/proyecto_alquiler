import { IPaginationDto } from 'src/common/dtos/pagination.dto';
import {
  IParametroDto,
  IParametroDtoUpdate,
  IParametroEntity,
} from './parametro.interface';

export interface IPostParametroCreateQuery {}
export interface IPostParametroCreateBody extends IParametroDto {}
export interface IPostParametroCreateResponse {
  id: number;
}
export interface IPostParametroCreateParam {}

export interface IGetParametroFindAllQuery extends IPaginationDto {
  expand?: string;
  expandRepo?: string[];
  grupo?: string;

  fk_persona_id?: number;

  activo?: boolean;
}
export interface IGetParametroFindAllBody {}
export interface IGetParametroFindAllResponse
  extends Partial<IParametroEntity> {}
export interface IGetParametroFindAllParam {}

export interface IGetParametroFindOneQuery {
  expand?: string;
  expandRepo?: string[];
  grupo?: string;

  fk_persona_id?: number;

  activo?: boolean;
}
export interface IGetParametroFindOneBody {}
export interface IGetParametroFindOneResponse
  extends Partial<IParametroEntity> {}
export interface IGetParametroFindOneParam {
  id: number;
}

export interface IDeleteParametroRemoveQuery {}
export interface IDeleteParametroRemoveBody {}
export interface IDeleteParametroRemoveResponse
  extends Partial<IParametroEntity> {}
export interface IDeleteParametroRemoveParam {
  id: number;
}

export interface IPatchParametroUpdateQuery {}
export interface IPatchParametroUpdateBody extends IParametroDtoUpdate {}
export interface IPatchParametroUpdateResponse
  extends Partial<IParametroEntity> {}
export interface IPatchParametroUpdateParam {
  id: number;
}

export interface IPatchParametroToggleQuery {}
export interface IPatchParametroToggleBody {}
export interface IPatchParametroToggleResponse
  extends Partial<IParametroEntity> {}
export interface IPatchParametroToggleParam {
  id: number;
}
