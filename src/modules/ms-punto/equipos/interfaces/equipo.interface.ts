export interface IEquipo {
  nombre: string;
  file?: string;

  precio: number;

  stock: number;
  stock_disponible: number;
  orden?: number;

  fk_categoria_id: number;
  fk_persona_id?: number;
}

export interface IEquipoDto extends IEquipo {}

export interface IEquipoDtoUpdate {
  nombre?: string;
  precio?: number;
  stock?: number;
  orden?: number;
  fk_categoria_id?: number;
}

export interface IEquipoTable extends IEquipo {
  creado_por?: number;

  creado_en?: Date;
}

export interface IEquipoTableUpdate
  extends Partial<Omit<IEquipoTable, 'creado_por' | 'creado_en'>> {
  modificado_por?: number;
  eliminado_por?: number;

  modificado_en?: Date;
  eliminado_en?: Date;
  activo?: boolean;
}

export interface IEquipoEntity {
  id: number;

  nombre: string;
  file?: string;

  precio: number;

  stock: number;
  stock_disponible: number;
  orden?: number;

  fk_categoria_id: number;
  fk_persona_id?: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  activo: boolean;
  estado: boolean;

  detalle?: IEquipoDetalleEntity;
}

export interface IEquipoDetalleEntity {
  categoria: string;
  nro_reservas_total: number;
}
