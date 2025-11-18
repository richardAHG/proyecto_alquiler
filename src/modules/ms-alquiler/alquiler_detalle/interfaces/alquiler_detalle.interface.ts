export interface IAlquilerDetalle {
  precio: number;

  cantidad: number;

  fk_alquiler_id: number;
  fk_equipo_id: number;
}

export interface IAlquilerDetalleDto extends IAlquilerDetalle {}

export interface IAlquilerDetalleDtoUpdate
  extends Partial<Omit<IAlquilerDetalleDto, 'creado_por' | 'creado_en'>> {
  observacion?: string;

  cantidad_retornada?: number;
}

export interface IAlquilerDetalleTable extends IAlquilerDetalle {
  creado_por?: number;

  creado_en?: Date;
}

export interface IAlquilerDetalleTableUpdate
  extends Partial<Omit<IAlquilerDetalleTable, 'creado_por' | 'creado_en'>> {
  modificado_por?: number;
  eliminado_por?: number;

  modificado_en?: Date;
  eliminado_en?: Date;
  activo?: boolean;
}

export interface IAlquilerDetalleEntity {
  id: number;

  observacion?: string;

  precio: number;

  cantidad: number;
  cantidad_retornada?: number;

  fk_alquiler_id: number;
  fk_equipo_id: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  activo: boolean;
  estado: boolean;

  especificacion?: IAlquilerDetalleEspecificacionEntity;
}

export interface IAlquilerDetalleEspecificacionEntity {
  sub_total: number;
  persona_name: string;
  persona_documento: string;
  estado_alquiler: string;
  equipo: string;
  categoria: string;
}
