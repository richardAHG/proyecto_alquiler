import { ICategoriaEntity, ICategoriaEquiposEntity } from '../interfaces';

export class Categoria implements ICategoriaEntity {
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

  constructor(objeto: Partial<Categoria>) {
    Object.assign(this, objeto);
  }

  static getExpandFields() {
    return ['equipos'];
  }
}
