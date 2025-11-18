import { IAlquilerDetalleEntity } from '../../alquiler_detalle/interfaces';

export interface IAlquiler {
  sub_total: number;

  fk_persona_id: number;
}

export interface IAlquilerDto extends IAlquiler {
  fecha_devolucion: string;
}

export interface IAlquilerDtoUpdate
  extends Partial<Omit<IAlquilerDto, 'creado_por' | 'creado_en'>> {
  fecha_resolucion?: string;
}

export interface IAlquilerTable extends IAlquiler {
  p_estado_alquiler_id: number;
  creado_por?: number;

  creado_en?: Date;
  fecha_devolucion: Date;
}

export interface IAlquilerTableUpdate
  extends Partial<Omit<IAlquilerTable, 'creado_por' | 'creado_en'>> {
  fecha_resolucion?: Date;
  modificado_por?: number;
  eliminado_por?: number;

  modificado_en?: Date;
  eliminado_en?: Date;
  activo?: boolean;
}

export interface IAlquilerEntity {
  id: number;

  sub_total: number;

  fk_persona_id: number;
  p_estado_alquiler_id: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  fecha_devolucion: Date;
  fecha_resolucion?: Date;

  activo: boolean;
  estado: boolean;

  especificacion?: IAlquilerEspecificacionEntity;
  detalles?: IAlquilerDetallesEntity[];
}

export interface IAlquilerEspecificacionEntity {
  persona_name: string;
  persona_documento: string;
  estado_alquiler: string;
}

export interface IAlquilerDetallesEntity extends IAlquilerDetalleEntity {
  equipo: string;
  categoria: string;
}
