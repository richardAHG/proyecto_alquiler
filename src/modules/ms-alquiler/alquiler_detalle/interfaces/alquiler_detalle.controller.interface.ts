import { IPaginationDto } from 'src/common/dtos/pagination.dto';
import {
  IAlquilerDetalleDto,
  IAlquilerDetalleDtoUpdate,
  IAlquilerDetalleEntity,
} from './alquiler_detalle.interface';

export interface IPostAlquilerDetalleCreateQuery {}
export interface IPostAlquilerDetalleCreateBody extends IAlquilerDetalleDto {}
export interface IPostAlquilerDetalleCreateResponse {
  id: number;
}
export interface IPostAlquilerDetalleCreateParam {}

export interface IGetAlquilerDetalleFindAllQuery extends IPaginationDto {
  expand?: string;
  expandRepo?: string[];

  fk_alquiler_id?: number;
  fk_equipo_id?: number;

  activo?: boolean;
}
export interface IGetAlquilerDetalleFindAllBody {}
export interface IGetAlquilerDetalleFindAllResponse
  extends Partial<IAlquilerDetalleEntity> {}
export interface IGetAlquilerDetalleFindAllParam {}

export interface IGetAlquilerDetalleFindOneQuery {
  expand?: string;
  expandRepo?: string[];

  fk_alquiler_id?: number;
  fk_equipo_id?: number;

  activo?: boolean;
}
export interface IGetAlquilerDetalleFindOneBody {}
export interface IGetAlquilerDetalleFindOneResponse
  extends Partial<IAlquilerDetalleEntity> {}
export interface IGetAlquilerDetalleFindOneParam {
  id: number;
}

export interface IDeleteAlquilerDetalleRemoveQuery {}
export interface IDeleteAlquilerDetalleRemoveBody {}
export interface IDeleteAlquilerDetalleRemoveResponse
  extends Partial<IAlquilerDetalleEntity> {}
export interface IDeleteAlquilerDetalleRemoveParam {
  id: number;
}

export interface IPatchAlquilerDetalleUpdateQuery {}
export interface IPatchAlquilerDetalleUpdateBody
  extends IAlquilerDetalleDtoUpdate {}
export interface IPatchAlquilerDetalleUpdateResponse
  extends Partial<IAlquilerDetalleEntity> {}
export interface IPatchAlquilerDetalleUpdateParam {
  id: number;
}

export interface IPatchAlquilerDetalleToggleQuery {}
export interface IPatchAlquilerDetalleToggleBody {}
export interface IPatchAlquilerDetalleToggleResponse
  extends Partial<IAlquilerDetalleEntity> {}
export interface IPatchAlquilerDetalleToggleParam {
  id: number;
}
