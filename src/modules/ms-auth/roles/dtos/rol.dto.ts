import { IRolEntity, IRolPersonasReservasEntity } from '../interfaces';

export class Rol implements IRolEntity {
  id: number;

  nombre: string;

  fk_persona_id?: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  activo: boolean;
  estado: boolean;
  personas_reservas?: IRolPersonasReservasEntity[];

  constructor(objeto: Partial<Rol>) {
    Object.assign(this, objeto);
  }

  static getExpandFields() {
    return ['personas_reservas'];
  }
}
