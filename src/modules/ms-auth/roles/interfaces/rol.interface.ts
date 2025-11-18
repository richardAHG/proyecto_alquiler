export interface IRol {
  nombre: string;

  fk_persona_id?: number;
}

export interface IRolDto extends IRol {}

export interface IRolDtoUpdate
  extends Partial<Omit<IRolDto, 'creado_por' | 'creado_en'>> {}

export interface IRolTable extends IRol {
  creado_por?: number;

  creado_en?: Date;
}

export interface IRolTableUpdate
  extends Partial<Omit<IRolTable, 'creado_por' | 'creado_en'>> {
  modificado_por?: number;
  eliminado_por?: number;

  modificado_en?: Date;
  eliminado_en?: Date;
  activo?: boolean;
}

export interface IRolEntity {
  id: number;

  nombre: string;

  fk_persona_id?: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  activo: boolean;
  estado: boolean;
  personas_reservas?: IRolPersonasReservasEntity[];
}

export interface IRolPersonasReservasEntity {
  nombre: string;
  contacto: string;
  cantidad_reservas: number;
}
