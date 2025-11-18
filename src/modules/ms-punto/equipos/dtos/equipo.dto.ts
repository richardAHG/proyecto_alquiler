import { IEquipoDetalleEntity, IEquipoEntity } from '../interfaces';

export class Equipo implements IEquipoEntity {
  id: number;

  nombre: string;
  file?: string;

  precio: number;

  stock: number;
  stock_disponible: number;
  orden?: number;

  fk_categoria_id: number;
  fk_persona_id?: number;

  creado_por?: number;
  modificado_por?: number;
  eliminado_por?: number;

  creado_en?: Date;
  modificado_en?: Date;
  eliminado_en?: Date;

  activo: boolean;
  estado: boolean;

  detalle?: IEquipoDetalleEntity;

  constructor(objeto: Partial<Equipo>) {
    Object.assign(this, objeto);
  }

  static getExpandFields() {
    return ['detalle'];
  }
}
