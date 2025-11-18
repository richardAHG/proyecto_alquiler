export interface IParametro {
  grupo: string;
  nombre: string;

  fk_persona_id?: number;
}

export interface IParametroDto extends IParametro {}

export interface IParametroDtoUpdate
  extends Partial<Omit<IParametroDto, 'creado_por' | 'creado_en'>> {}

export interface IParametroTable extends IParametro {
  valor: number;

  creado_por?: number;

  creado_en?: Date;
}

export interface IParametroTableUpdate
  extends Partial<Omit<IParametroTable, 'creado_por' | 'creado_en'>> {
  modificado_por?: number;
  eliminado_por?: number;

  modificado_en?: Date;
  eliminado_en?: Date;
  activo?: boolean;
}

export interface IParametroEntity {
  id: number;

  grupo: string;
  nombre: string;

  valor: number;

  fk_persona_id?: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  activo: boolean;
  estado: boolean;
}
