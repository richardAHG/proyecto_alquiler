import { IPaginationDto } from 'src/common/dtos/pagination.dto';
import {
  ICategoriaDto,
  ICategoriaDtoUpdate,
  ICategoriaEntity,
} from './categoria.interface';

export interface IPostCategoriaCreateQuery {}
export interface IPostCategoriaCreateBody extends ICategoriaDto {}
export interface IPostCategoriaCreateResponse {
  id: number;
}
export interface IPostCategoriaCreateParam {}

export interface IGetCategoriaFindAllQuery extends IPaginationDto {
  expand?: string;
  expandRepo?: string[];

  nombre?: string;

  nivel?: number;

  fk_persona_id?: number;
  parent_id?: number;

  activo?: boolean;
}
export interface IGetCategoriaFindAllBody {}
export interface IGetCategoriaFindAllResponse
  extends Partial<ICategoriaEntity> {}
export interface IGetCategoriaFindAllParam {}

export interface IGetCategoriaFindOneQuery {
  expand?: string;
  expandRepo?: string[];

  nombre?: string;

  nivel?: number;

  fk_persona_id?: number;
  parent_id?: number;

  activo?: boolean;
}
export interface IGetCategoriaFindOneBody {}
export interface IGetCategoriaFindOneResponse
  extends Partial<ICategoriaEntity> {}
export interface IGetCategoriaFindOneParam {
  id: number;
}

export interface IDeleteCategoriaRemoveQuery {}
export interface IDeleteCategoriaRemoveBody {}
export interface IDeleteCategoriaRemoveResponse
  extends Partial<ICategoriaEntity> {}
export interface IDeleteCategoriaRemoveParam {
  id: number;
}

export interface IPatchCategoriaUpdateQuery {}
export interface IPatchCategoriaUpdateBody extends ICategoriaDtoUpdate {}
export interface IPatchCategoriaUpdateResponse
  extends Partial<ICategoriaEntity> {}
export interface IPatchCategoriaUpdateParam {
  id: number;
}

export interface IPatchCategoriaToggleQuery {}
export interface IPatchCategoriaToggleBody {}
export interface IPatchCategoriaToggleResponse
  extends Partial<ICategoriaEntity> {}
export interface IPatchCategoriaToggleParam {
  id: number;
}
