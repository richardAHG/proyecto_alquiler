import { IEquipoEntity } from '../../equipos/interfaces';

export interface ICategoria {
  nombre: string;

  orden?: number;

  fk_persona_id?: number;
  parent_id?: number;
}

export interface ICategoriaDto extends ICategoria {}

export interface ICategoriaDtoUpdate {
  nombre?: string;

  orden?: number;
}

export interface ICategoriaTable extends ICategoria {
  nivel?: number;

  creado_por?: number;

  creado_en?: Date;
}

export interface ICategoriaTableUpdate
  extends Partial<Omit<ICategoriaTable, 'creado_por' | 'creado_en'>> {
  modificado_por?: number;
  eliminado_por?: number;

  modificado_en?: Date;
  eliminado_en?: Date;
  activo?: boolean;
}

export interface ICategoriaEntity {
  id: number;

  nombre: string;

  nivel?: number;
  orden?: number;

  fk_persona_id?: number;
  parent_id?: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  activo: boolean;
  estado: boolean;

  equipos?: ICategoriaEquiposEntity[];
}

export interface ICategoriaEquiposEntity extends IEquipoEntity {}
