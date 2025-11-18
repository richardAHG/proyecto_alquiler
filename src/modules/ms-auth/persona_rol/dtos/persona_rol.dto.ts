import { IPersonaRolEntity } from '../interfaces';

export class PersonaRol implements IPersonaRolEntity {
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

  constructor(objeto: Partial<PersonaRol>) {
    Object.assign(this, objeto);
  }

  static getExpandFields() {
    return [];
  }
}
