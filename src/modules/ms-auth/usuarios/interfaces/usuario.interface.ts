export interface IUsuario {
  usuario: string;
  password: string;
  telefono?: string;

  p_codigo_pais_id?: number;
  fk_persona_id: number;
}

export interface IUsuarioDto extends IUsuario {}

export interface IUsuarioDtoUpdate {
  password?: string;
  telefono?: string;
}

export interface IUsuarioTable extends IUsuario {
  creado_por?: number;

  creado_en?: Date;
}

export interface IUsuarioTableUpdate
  extends Partial<Omit<IUsuarioTable, 'creado_por' | 'creado_en'>> {
  modificado_por?: number;
  eliminado_por?: number;

  modificado_en?: Date;
  eliminado_en?: Date;
  activo?: boolean;
}

export interface IUsuarioEntity {
  id: number;

  usuario: string;
  password: string;
  telefono?: string;

  p_codigo_pais_id?: number;
  fk_persona_id: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  activo: boolean;
  estado: boolean;
}
