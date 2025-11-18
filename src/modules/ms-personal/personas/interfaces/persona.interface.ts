export interface IPersona {
  nombre: string;
  apellido_paterno?: string;
  apellido_materno?: string;
  numero_documento?: string;
  correo?: string;
  direccion?: string;

  p_documento_id?: number;
}

export interface IPersonaDto extends IPersona {}

export interface IPersonaDtoUpdate
  extends Partial<Omit<IPersonaDto, 'creado_por' | 'creado_en'>> {}

export interface IPersonaTable extends IPersona {
  creado_por?: number;

  creado_en?: Date;
}

export interface IPersonaTableUpdate
  extends Partial<Omit<IPersonaTable, 'creado_por' | 'creado_en'>> {
  modificado_por?: number;
  eliminado_por?: number;

  modificado_en?: Date;
  eliminado_en?: Date;
  activo?: boolean;
}

export interface IPersonaEntity {
  id: number;

  nombre: string;
  apellido_paterno?: string;
  apellido_materno?: string;
  numero_documento?: string;
  correo?: string;
  direccion?: string;

  p_documento_id?: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  activo: boolean;
  estado: boolean;
}
