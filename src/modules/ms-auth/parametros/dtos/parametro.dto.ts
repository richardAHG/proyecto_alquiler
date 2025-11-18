import { IParametroEntity } from '../interfaces';

export class Parametro implements IParametroEntity {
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

  constructor(objeto: Partial<Parametro>) {
    Object.assign(this, objeto);
  }

  static getExpandFields() {
    return [];
  }
}
