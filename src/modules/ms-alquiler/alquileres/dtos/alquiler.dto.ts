import {
  IAlquilerDetallesEntity,
  IAlquilerEntity,
  IAlquilerEspecificacionEntity,
} from '../interfaces';

export class Alquiler implements IAlquilerEntity {
  id: number;

  sub_total: number;

  fk_persona_id: number;
  p_estado_alquiler_id: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  fecha_devolucion: Date;

  activo: boolean;
  estado: boolean;

  especificacion?: IAlquilerEspecificacionEntity;
  detalles?: IAlquilerDetallesEntity[];

  constructor(objeto: Partial<Alquiler>) {
    Object.assign(this, objeto);
  }

  static getExpandFields() {
    return ['especificacion', 'detalles'];
  }
}
