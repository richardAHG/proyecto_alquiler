import { IMantenimientoEntity, IMantenimientoEspecificacionEntity } from '../interfaces';

export class Mantenimiento implements IMantenimientoEntity {
  id: number;

  cantidad: number;

  fk_alquiler_detalle_id?: number;
  fk_equipo_id: number;
  p_estado_mantenimiento_id: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  fecha_resolucion: Date;

  activo: boolean;
  estado: boolean;

  especificacion?: IMantenimientoEspecificacionEntity;

  constructor(objeto: Partial<Mantenimiento>) {
    Object.assign(this, objeto);
  }

  static getExpandFields() {
    return ['especificacion'];
  }
}
