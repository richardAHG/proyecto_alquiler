import { IPaginationDto } from 'src/common/dtos/pagination.dto';
import {
  IAlquilerDto,
  IAlquilerDtoUpdate,
  IAlquilerEntity,
} from './alquiler.interface';

export interface IPostAlquilerCreateQuery {}
export interface IPostAlquilerCreateBody extends IAlquilerDto {}
export interface IPostAlquilerCreateResponse {
  id: number;
}
export interface IPostAlquilerCreateParam {}

export interface IGetAlquilerFindAllQuery extends IPaginationDto {
  expand?: string;
  expandRepo?: string[];

  fecha_inicio?: string;
  fecha_fin?: string;

  fk_persona_id?: number;
  p_estado_alquiler_id?: number;

  activo?: boolean;
}
export interface IGetAlquilerFindAllBody {}
export interface IGetAlquilerFindAllResponse extends Partial<IAlquilerEntity> {}
export interface IGetAlquilerFindAllParam {}

export interface IGetAlquilerFindOneQuery {
  expand?: string;
  expandRepo?: string[];

  fk_persona_id?: number;
  p_estado_alquiler_id?: number;

  activo?: boolean;
}
export interface IGetAlquilerFindOneBody {}
export interface IGetAlquilerFindOneResponse extends Partial<IAlquilerEntity> {}
export interface IGetAlquilerFindOneParam {
  id: number;
}

export interface IDeleteAlquilerRemoveQuery {}
export interface IDeleteAlquilerRemoveBody {}
export interface IDeleteAlquilerRemoveResponse
  extends Partial<IAlquilerEntity> {}
export interface IDeleteAlquilerRemoveParam {
  id: number;
}

export interface IPatchAlquilerUpdateQuery {}
export interface IPatchAlquilerUpdateBody extends IAlquilerDtoUpdate {}
export interface IPatchAlquilerUpdateResponse
  extends Partial<IAlquilerEntity> {}
export interface IPatchAlquilerUpdateParam {
  id: number;
}

export interface IPatchAlquilerToggleQuery {}
export interface IPatchAlquilerToggleBody {}
export interface IPatchAlquilerToggleResponse
  extends Partial<IAlquilerEntity> {}
export interface IPatchAlquilerToggleParam {
  id: number;
}

export interface IPostAlquilerAlquilarQuery {}
export interface IPostAlquilerAlquilarBody {
  equipos_alquiler: IEquipoAlquiler[];
  fecha_devolucion: string;
}
export interface IEquipoAlquiler {
  equipo_id: number;
  cantidad: number;
  equipo_precio?: number;
}

export interface IPostAlquilerAlquilarResponse
  extends Partial<IAlquilerEntity> {}
export interface IPostAlquilerAlquilarParam {}

export interface IPatchAlquilerDevolverQuery {}
export interface IPatchAlquilerDevolverBody {
  observacion?: string;

  alquiler_detalle_id: number;
  cantidad_retornada: number;
}
export interface IPatchAlquilerDevolverResponse
  extends Partial<IAlquilerEntity> {}
export interface IPatchAlquilerDevolverParam {}
