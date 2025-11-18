import { IUsuarioEntity } from '../interfaces';

export class Usuario implements IUsuarioEntity {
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

  constructor(objeto: Partial<Usuario>) {
    Object.assign(this, objeto);
  }

  static getExpandFields() {
    return [];
  }
}
