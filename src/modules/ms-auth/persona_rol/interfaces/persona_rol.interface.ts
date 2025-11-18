export interface IPersonaRol {
  fk_persona_id: number;
  fk_rol_id: number;
}

export interface IPersonaRolDto extends IPersonaRol {}

export interface IPersonaRolDtoUpdate
  extends Partial<Omit<IPersonaRolDto, 'creado_por' | 'creado_en'>> {}

export interface IPersonaRolTable extends IPersonaRol {
  creado_por?: number;

  creado_en?: Date;
}

export interface IPersonaRolTableUpdate
  extends Partial<Omit<IPersonaRolTable, 'creado_por' | 'creado_en'>> {
  modificado_por?: number;
  eliminado_por?: number;

  modificado_en?: Date;
  eliminado_en?: Date;
  activo?: boolean;
}

export interface IPersonaRolEntity {
  id: number;

  fk_persona_id: number;
  fk_rol_id: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  activo: boolean;
  estado: boolean;
}
