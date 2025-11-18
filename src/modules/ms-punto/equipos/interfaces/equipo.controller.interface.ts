import { IPaginationDto } from 'src/common/dtos/pagination.dto';
import {
  IEquipoDto,
  IEquipoDtoUpdate,
  IEquipoEntity,
} from './equipo.interface';

export interface IPostEquipoCreateQuery {}
export interface IPostEquipoCreateBody extends IEquipoDto {}
export interface IPostEquipoCreateResponse {
  id: number;
}
export interface IPostEquipoCreateParam {}

export interface IGetEquipoFindAllQuery extends IPaginationDto {
  expand?: string;
  expandRepo?: string[];

  nombre?: string;

  fk_categoria_id?: number;
  fk_persona_id?: number;

  activo?: boolean;
}
export interface IGetEquipoFindAllBody {}
export interface IGetEquipoFindAllResponse extends Partial<IEquipoEntity> {}
export interface IGetEquipoFindAllParam {}

export interface IGetEquipoFindOneQuery {
  expand?: string;
  expandRepo?: string[];

  nombre?: string;

  fk_categoria_id?: number;
  fk_persona_id?: number;

  activo?: boolean;
}
export interface IGetEquipoFindOneBody {}
export interface IGetEquipoFindOneResponse extends Partial<IEquipoEntity> {}
export interface IGetEquipoFindOneParam {
  id: number;
}

export interface IDeleteEquipoRemoveQuery {}
export interface IDeleteEquipoRemoveBody {}
export interface IDeleteEquipoRemoveResponse extends Partial<IEquipoEntity> {}
export interface IDeleteEquipoRemoveParam {
  id: number;
}

export interface IPatchEquipoUpdateQuery {}
export interface IPatchEquipoUpdateBody extends IEquipoDtoUpdate {}
export interface IPatchEquipoUpdateResponse extends Partial<IEquipoEntity> {}
export interface IPatchEquipoUpdateParam {
  id: number;
}

export interface IPatchEquipoToggleQuery {}
export interface IPatchEquipoToggleBody {}
export interface IPatchEquipoToggleResponse extends Partial<IEquipoEntity> {}
export interface IPatchEquipoToggleParam {
  id: number;
}
