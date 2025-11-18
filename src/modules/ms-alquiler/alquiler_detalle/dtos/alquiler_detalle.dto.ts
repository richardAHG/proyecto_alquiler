import {
  IAlquilerDetalleEntity,
  IAlquilerDetalleEspecificacionEntity,
} from '../interfaces';

export class AlquilerDetalle implements IAlquilerDetalleEntity {
  id: number;

  observacion?: string;

  precio: number;

  cantidad: number;
  cantidad_retornada?: number;

  fk_alquiler_id: number;
  fk_equipo_id: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  activo: boolean;
  estado: boolean;

  especificacion?: IAlquilerDetalleEspecificacionEntity;

  constructor(objeto: Partial<AlquilerDetalle>) {
    Object.assign(this, objeto);
  }

  static getExpandFields() {
    return ['especificacion'];
  }
}
