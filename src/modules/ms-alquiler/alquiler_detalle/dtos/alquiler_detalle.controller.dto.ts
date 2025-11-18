import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Matches,
  Min,
} from 'class-validator';
import {
  IDeleteAlquilerDetalleRemoveBody,
  IDeleteAlquilerDetalleRemoveParam,
  IDeleteAlquilerDetalleRemoveQuery,
  IDeleteAlquilerDetalleRemoveResponse,
  IGetAlquilerDetalleFindAllBody,
  IGetAlquilerDetalleFindAllParam,
  IGetAlquilerDetalleFindAllQuery,
  IGetAlquilerDetalleFindAllResponse,
  IGetAlquilerDetalleFindOneBody,
  IGetAlquilerDetalleFindOneParam,
  IGetAlquilerDetalleFindOneQuery,
  IGetAlquilerDetalleFindOneResponse,
  IPatchAlquilerDetalleToggleBody,
  IPatchAlquilerDetalleToggleParam,
  IPatchAlquilerDetalleToggleQuery,
  IPatchAlquilerDetalleToggleResponse,
  IPatchAlquilerDetalleUpdateBody,
  IPatchAlquilerDetalleUpdateParam,
  IPatchAlquilerDetalleUpdateQuery,
  IPatchAlquilerDetalleUpdateResponse,
  IPostAlquilerDetalleCreateBody,
  IPostAlquilerDetalleCreateParam,
  IPostAlquilerDetalleCreateQuery,
  IPostAlquilerDetalleCreateResponse,
} from '../interfaces';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { AlquilerDetalle } from './alquiler_detalle.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { Transform } from 'class-transformer';

export class PostAlquilerDetalleCreateQuery
  implements IPostAlquilerDetalleCreateQuery
{
  constructor(objeto: Partial<PostAlquilerDetalleCreateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostAlquilerDetalleCreateBody
  implements IPostAlquilerDetalleCreateBody
{
  @ApiProperty({
    description: `Precio. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
    maximum: 1,
    format: 'decimal',
    multipleOf: 0.0000000001, // Para precisión de 10 decimales
  })
  @IsNotEmpty({ message: 'precio es requerido' })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'precio debe ser numérico con hasta 2 decimales' },
  )
  @Min(0, { message: 'precio debe ser minimo 0' })
  precio: number;

  @ApiProperty({
    description: `Cantidad. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'cantidad es requerido' })
  @IsNumber({}, { message: 'cantidad debe ser numerico' })
  cantidad: number;

  @ApiProperty({
    description: `FK_ID alquiler. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'fk_alquiler_id es requerido' })
  @IsNumber({}, { message: 'fk_alquiler_id debe ser numerico' })
  fk_alquiler_id: number;
  @ApiProperty({
    description: `FK_ID equipo. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'fk_equipo_id es requerido' })
  @IsNumber({}, { message: 'fk_equipo_id debe ser numerico' })
  fk_equipo_id: number;

  constructor(objeto: Partial<PostAlquilerDetalleCreateBody>) {
    Object.assign(this, objeto);
  }
}
export class PostAlquilerDetalleCreateResponse
  extends PartialType(AlquilerDetalle)
  implements IPostAlquilerDetalleCreateResponse
{
  id: number;
  constructor(objeto: Partial<PostAlquilerDetalleCreateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PostAlquilerDetalleCreateParam
  implements IPostAlquilerDetalleCreateParam
{
  constructor(objeto: Partial<PostAlquilerDetalleCreateParam>) {
    Object.assign(this, objeto);
  }
}

export class GetAlquilerDetalleFindAllQuery
  extends PaginationDto
  implements IGetAlquilerDetalleFindAllQuery
{
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${AlquilerDetalle.getExpandFields().join(', ')}`,
    example: AlquilerDetalle.getExpandFields()[0],
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'expand es opcional' })
  @IsString({ message: 'expand debe ser cadena' })
  expand?: string;
  expandRepo?: string[];

  @ApiProperty({
    description: `FK_ID alquiler. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'fk_alquiler_id es opcional' })
  @IsNumber({}, { message: 'fk_alquiler_id debe ser numerico' })
  fk_alquiler_id?: number;
  @ApiProperty({
    description: `FK_ID equipo. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'fk_equipo_id es opcional' })
  @IsNumber({}, { message: 'fk_equipo_id debe ser numerico' })
  fk_equipo_id?: number;

  @ApiProperty({
    description: `Campo activo. 
  - Debe ser boolean`,
    example: true,
    required: false, // IsOptional
    type: Boolean,
  })
  @IsOptional({ message: 'activo es opcional' })
  @IsBoolean({ message: 'activo debe ser booleano' })
  @Transform(({ obj }) => obj?.activo === 'true' || obj?.activo === true)
  activo?: boolean;

  constructor(objeto: Partial<GetAlquilerDetalleFindAllQuery>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetAlquilerDetalleFindAllBody
  implements IGetAlquilerDetalleFindAllBody
{
  constructor(objeto: Partial<GetAlquilerDetalleFindAllBody>) {
    Object.assign(this, objeto);
  }
}
export class GetAlquilerDetalleFindAllResponse
  extends PartialType(AlquilerDetalle)
  implements IGetAlquilerDetalleFindAllResponse
{
  constructor(objeto: Partial<GetAlquilerDetalleFindAllResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetAlquilerDetalleFindAllParam
  implements IGetAlquilerDetalleFindAllParam
{
  constructor(objeto: Partial<GetAlquilerDetalleFindAllParam>) {
    Object.assign(this, objeto);
  }
}

export class GetAlquilerDetalleFindOneQuery
  implements IGetAlquilerDetalleFindOneQuery
{
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${AlquilerDetalle.getExpandFields().join(', ')}`,
    example: AlquilerDetalle.getExpandFields()[0],
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'expand es opcional' })
  @IsString({ message: 'expand debe ser cadena' })
  expand?: string;
  expandRepo?: string[];

  @ApiProperty({
    description: `FK_ID alquiler. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'fk_alquiler_id es opcional' })
  @IsNumber({}, { message: 'fk_alquiler_id debe ser numerico' })
  fk_alquiler_id?: number;
  @ApiProperty({
    description: `FK_ID equipo. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'fk_equipo_id es opcional' })
  @IsNumber({}, { message: 'fk_equipo_id debe ser numerico' })
  fk_equipo_id?: number;

  @ApiProperty({
    description: `Campo activo. 
  - Debe ser boolean`,
    example: true,
    required: false, // IsOptional
    type: Boolean,
  })
  @IsOptional({ message: 'activo es opcional' })
  @IsBoolean({ message: 'activo debe ser booleano' })
  @Transform(({ obj }) => obj?.activo === 'true' || obj?.activo === true)
  activo?: boolean;
  constructor(objeto: Partial<GetAlquilerDetalleFindOneQuery>) {
    Object.assign(this, objeto);
  }
}
export class GetAlquilerDetalleFindOneBody
  implements IGetAlquilerDetalleFindOneBody
{
  constructor(objeto: Partial<GetAlquilerDetalleFindOneBody>) {
    Object.assign(this, objeto);
  }
}
export class GetAlquilerDetalleFindOneResponse
  extends PartialType(AlquilerDetalle)
  implements IGetAlquilerDetalleFindOneResponse
{
  constructor(objeto: Partial<GetAlquilerDetalleFindOneResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetAlquilerDetalleFindOneParam
  implements IGetAlquilerDetalleFindOneParam
{
  @ApiProperty({
    description: `ID alquiler detalle. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'id es requerido' })
  @IsNumber({}, { message: 'id debe ser numerico' })
  @IsPositive({ message: 'id debe ser numérico positivo' })
  id: number;
  constructor(objeto: Partial<GetAlquilerDetalleFindOneParam>) {
    Object.assign(this, objeto);
  }
}

export class DeleteAlquilerDetalleRemoveQuery
  implements IDeleteAlquilerDetalleRemoveQuery
{
  constructor(objeto: Partial<DeleteAlquilerDetalleRemoveQuery>) {
    Object.assign(this, objeto);
  }
}
export class DeleteAlquilerDetalleRemoveBody
  implements IDeleteAlquilerDetalleRemoveBody
{
  constructor(objeto: Partial<DeleteAlquilerDetalleRemoveBody>) {
    Object.assign(this, objeto);
  }
}
export class DeleteAlquilerDetalleRemoveResponse
  extends PartialType(AlquilerDetalle)
  implements IDeleteAlquilerDetalleRemoveResponse
{
  constructor(objeto: Partial<DeleteAlquilerDetalleRemoveResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class DeleteAlquilerDetalleRemoveParam
  implements IDeleteAlquilerDetalleRemoveParam
{
  @ApiProperty({
    description: `ID alquiler detalle. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'id es requerido' })
  @IsNumber({}, { message: 'id debe ser numerico' })
  @IsPositive({ message: 'id debe ser numérico positivo' })
  id: number;
  constructor(objeto: Partial<DeleteAlquilerDetalleRemoveParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchAlquilerDetalleUpdateQuery
  implements IPatchAlquilerDetalleUpdateQuery
{
  constructor(objeto: Partial<PatchAlquilerDetalleUpdateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerDetalleUpdateBody
  extends PartialType(PostAlquilerDetalleCreateBody)
  implements IPatchAlquilerDetalleUpdateBody
{
  @ApiProperty({
    description: `Observacion. 
  - Debe ser cadena`,
    example: 'prueba',
    required: false, // IsOptional
    type: String,
    minLength: 3,
    maxLength: 255,
  })
  @IsOptional({ message: 'observacion es opcional' })
  @IsString({ message: 'observacion debe ser cadena' })
  observacion: string;

  @ApiProperty({
    description: `Cantidad retornada. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'cantidad_retornada es opcional' })
  @IsNumber({}, { message: 'cantidad_retornada debe ser numerico' })
  cantidad_retornada?: number;
  constructor(objeto: Partial<PatchAlquilerDetalleUpdateBody>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerDetalleUpdateResponse
  extends PartialType(AlquilerDetalle)
  implements IPatchAlquilerDetalleUpdateResponse
{
  constructor(objeto: Partial<PatchAlquilerDetalleUpdateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerDetalleUpdateParam
  implements IPatchAlquilerDetalleUpdateParam
{
  @ApiProperty({
    description: `ID alquiler detalle. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'id es requerido' })
  @IsNumber({}, { message: 'id debe ser numerico' })
  @IsPositive({ message: 'id debe ser numérico positivo' })
  id: number;
  constructor(objeto: Partial<PatchAlquilerDetalleUpdateParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchAlquilerDetalleToggleQuery
  implements IPatchAlquilerDetalleToggleQuery
{
  constructor(objeto: Partial<PatchAlquilerDetalleToggleQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerDetalleToggleBody
  implements IPatchAlquilerDetalleToggleBody
{
  constructor(objeto: Partial<PatchAlquilerDetalleToggleBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerDetalleToggleResponse
  extends PartialType(AlquilerDetalle)
  implements IPatchAlquilerDetalleToggleResponse
{
  constructor(objeto: Partial<PatchAlquilerDetalleToggleResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerDetalleToggleParam
  implements IPatchAlquilerDetalleToggleParam
{
  @ApiProperty({
    description: `ID alquiler detalle. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'id es requerido' })
  @IsNumber({}, { message: 'id debe ser numerico' })
  @IsPositive({ message: 'id debe ser numérico positivo' })
  id: number;
  constructor(objeto: Partial<PatchAlquilerDetalleToggleParam>) {
    Object.assign(this, objeto);
  }
}
