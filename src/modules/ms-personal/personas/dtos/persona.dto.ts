import { IPersonaEntity } from '../interfaces';

export class Persona implements IPersonaEntity {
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

  constructor(objeto: Partial<Persona>) {
    Object.assign(this, objeto);
  }

  static getExpandFields() {
    return [];
  }
}
