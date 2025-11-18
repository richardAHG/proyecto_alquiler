import { IPaginationDto } from 'src/common/dtos/pagination.dto';
import {
  IMantenimientoDto,
  IMantenimientoDtoUpdate,
  IMantenimientoEntity,
} from './mantenimiento.interface';

export interface IPostMantenimientoCreateQuery {}
export interface IPostMantenimientoCreateBody extends IMantenimientoDto {}
export interface IPostMantenimientoCreateResponse {
  id: number;
}
export interface IPostMantenimientoCreateParam {}

export interface IGetMantenimientoFindAllQuery extends IPaginationDto {
  expand?: string;
  expandRepo?: string[];

  fk_equipo_id?: number;
  p_estado_mantenimiento_id?: number;

  activo?: boolean;
}
export interface IGetMantenimientoFindAllBody {}
export interface IGetMantenimientoFindAllResponse
  extends Partial<IMantenimientoEntity> {}
export interface IGetMantenimientoFindAllParam {}

export interface IGetMantenimientoFindOneQuery {
  expand?: string;
  expandRepo?: string[];

  fk_equipo_id?: number;
  p_estado_mantenimiento_id?: number;

  activo?: boolean;
}
export interface IGetMantenimientoFindOneBody {}
export interface IGetMantenimientoFindOneResponse
  extends Partial<IMantenimientoEntity> {}
export interface IGetMantenimientoFindOneParam {
  id: number;
}

export interface IDeleteMantenimientoRemoveQuery {}
export interface IDeleteMantenimientoRemoveBody {}
export interface IDeleteMantenimientoRemoveResponse
  extends Partial<IMantenimientoEntity> {}
export interface IDeleteMantenimientoRemoveParam {
  id: number;
}

export interface IPatchMantenimientoUpdateQuery {}
export interface IPatchMantenimientoUpdateBody
  extends IMantenimientoDtoUpdate {}
export interface IPatchMantenimientoUpdateResponse
  extends Partial<IMantenimientoEntity> {}
export interface IPatchMantenimientoUpdateParam {
  id: number;
}

export interface IPatchMantenimientoToggleQuery {}
export interface IPatchMantenimientoToggleBody {}
export interface IPatchMantenimientoToggleResponse
  extends Partial<IMantenimientoEntity> {}
export interface IPatchMantenimientoToggleParam {
  id: number;
}

export interface IPatchMantenimientoChangeStateQuery {}
export interface IPatchMantenimientoChangeStateBody {
  // p_estado_mantenimiento_id: number;
  // fecha_resolucion: string;
}
export interface IPatchMantenimientoChangeStateResponse
  extends Partial<IMantenimientoEntity> {}
export interface IPatchMantenimientoChangeStateParam {
  id: number;
}
