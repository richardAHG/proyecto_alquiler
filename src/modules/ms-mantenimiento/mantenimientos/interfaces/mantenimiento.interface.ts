export interface IMantenimiento {
  cantidad: number;

  fk_alquiler_detalle_id?: number;
  fk_equipo_id: number;
}

export interface IMantenimientoDto extends IMantenimiento {}

export interface IMantenimientoDtoUpdate
  extends Partial<Omit<IMantenimientoDto, 'creado_por' | 'creado_en'>> {}

export interface IMantenimientoTable extends IMantenimiento {
  creado_por?: number;

  creado_en?: Date;
  p_estado_mantenimiento_id: number;
}

export interface IMantenimientoTableUpdate
  extends Partial<Omit<IMantenimientoTable, 'creado_por' | 'creado_en'>> {
  modificado_por?: number;
  eliminado_por?: number;

  modificado_en?: Date;
  eliminado_en?: Date;
  activo?: boolean;
  fecha_resolucion?: Date;
}

export interface IMantenimientoEntity {
  id: number;

  cantidad: number;

  fk_alquiler_detalle_id?: number;
  fk_equipo_id: number;
  p_estado_mantenimiento_id: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  fecha_resolucion: Date;

  activo: boolean;
  estado: boolean;

  especificacion?: IMantenimientoEspecificacionEntity;
}

export interface IMantenimientoEspecificacionEntity {
  responsable_name: string;
  responsable_documento: string;
  perdida: number;
  equipo: string;
  categoria: string;
  estado_mantenimiento: string;
}
