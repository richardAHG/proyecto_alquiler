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
  IDeleteMantenimientoRemoveBody,
  IDeleteMantenimientoRemoveParam,
  IDeleteMantenimientoRemoveQuery,
  IDeleteMantenimientoRemoveResponse,
  IGetMantenimientoFindAllBody,
  IGetMantenimientoFindAllParam,
  IGetMantenimientoFindAllQuery,
  IGetMantenimientoFindAllResponse,
  IGetMantenimientoFindOneBody,
  IGetMantenimientoFindOneParam,
  IGetMantenimientoFindOneQuery,
  IGetMantenimientoFindOneResponse,
  IPatchMantenimientoChangeStateBody,
  IPatchMantenimientoChangeStateParam,
  IPatchMantenimientoChangeStateQuery,
  IPatchMantenimientoChangeStateResponse,
  IPatchMantenimientoToggleBody,
  IPatchMantenimientoToggleParam,
  IPatchMantenimientoToggleQuery,
  IPatchMantenimientoToggleResponse,
  IPatchMantenimientoUpdateBody,
  IPatchMantenimientoUpdateParam,
  IPatchMantenimientoUpdateQuery,
  IPatchMantenimientoUpdateResponse,
  IPostMantenimientoCreateBody,
  IPostMantenimientoCreateParam,
  IPostMantenimientoCreateQuery,
  IPostMantenimientoCreateResponse,
} from '../interfaces';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { Mantenimiento } from './mantenimiento.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { Transform } from 'class-transformer';

export class PostMantenimientoCreateQuery
  implements IPostMantenimientoCreateQuery
{
  constructor(objeto: Partial<PostMantenimientoCreateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostMantenimientoCreateBody
  implements IPostMantenimientoCreateBody
{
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
    description: `FK_ID alquiler detalle. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'fk_alquiler_detalle_id es opcional' })
  @IsNumber({}, { message: 'fk_alquiler_detalle_id debe ser numerico' })
  fk_alquiler_detalle_id?: number;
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

  constructor(objeto: Partial<PostMantenimientoCreateBody>) {
    Object.assign(this, objeto);
  }
}
export class PostMantenimientoCreateResponse
  extends PartialType(Mantenimiento)
  implements IPostMantenimientoCreateResponse
{
  id: number;
  constructor(objeto: Partial<PostMantenimientoCreateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PostMantenimientoCreateParam
  implements IPostMantenimientoCreateParam
{
  constructor(objeto: Partial<PostMantenimientoCreateParam>) {
    Object.assign(this, objeto);
  }
}

export class GetMantenimientoFindAllQuery
  extends PaginationDto
  implements IGetMantenimientoFindAllQuery
{
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Mantenimiento.getExpandFields().join(', ')}`,
    example: Mantenimiento.getExpandFields()[0],
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'expand es opcional' })
  @IsString({ message: 'expand debe ser cadena' })
  expand?: string;
  expandRepo?: string[];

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
    description: `ID estado mantenimiento - ESTADO_MANTENIMIENTO. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'p_estado_mantenimiento_id es opcional' })
  @IsNumber({}, { message: 'p_estado_mantenimiento_id debe ser numerico' })
  p_estado_mantenimiento_id?: number;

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

  constructor(objeto: Partial<GetMantenimientoFindAllQuery>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetMantenimientoFindAllBody
  implements IGetMantenimientoFindAllBody
{
  constructor(objeto: Partial<GetMantenimientoFindAllBody>) {
    Object.assign(this, objeto);
  }
}
export class GetMantenimientoFindAllResponse
  extends PartialType(Mantenimiento)
  implements IGetMantenimientoFindAllResponse
{
  constructor(objeto: Partial<GetMantenimientoFindAllResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetMantenimientoFindAllParam
  implements IGetMantenimientoFindAllParam
{
  constructor(objeto: Partial<GetMantenimientoFindAllParam>) {
    Object.assign(this, objeto);
  }
}

export class GetMantenimientoFindOneQuery
  implements IGetMantenimientoFindOneQuery
{
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Mantenimiento.getExpandFields().join(', ')}`,
    example: Mantenimiento.getExpandFields()[0],
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'expand es opcional' })
  @IsString({ message: 'expand debe ser cadena' })
  expand?: string;
  expandRepo?: string[];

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
    description: `ID estado mantenimiento - ESTADO_MANTENIMIENTO. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'p_estado_mantenimiento_id es opcional' })
  @IsNumber({}, { message: 'p_estado_mantenimiento_id debe ser numerico' })
  p_estado_mantenimiento_id?: number;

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
  constructor(objeto: Partial<GetMantenimientoFindOneQuery>) {
    Object.assign(this, objeto);
  }
}
export class GetMantenimientoFindOneBody
  implements IGetMantenimientoFindOneBody
{
  constructor(objeto: Partial<GetMantenimientoFindOneBody>) {
    Object.assign(this, objeto);
  }
}
export class GetMantenimientoFindOneResponse
  extends PartialType(Mantenimiento)
  implements IGetMantenimientoFindOneResponse
{
  constructor(objeto: Partial<GetMantenimientoFindOneResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetMantenimientoFindOneParam
  implements IGetMantenimientoFindOneParam
{
  @ApiProperty({
    description: `ID mantenimiento. 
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
  constructor(objeto: Partial<GetMantenimientoFindOneParam>) {
    Object.assign(this, objeto);
  }
}

export class DeleteMantenimientoRemoveQuery
  implements IDeleteMantenimientoRemoveQuery
{
  constructor(objeto: Partial<DeleteMantenimientoRemoveQuery>) {
    Object.assign(this, objeto);
  }
}
export class DeleteMantenimientoRemoveBody
  implements IDeleteMantenimientoRemoveBody
{
  constructor(objeto: Partial<DeleteMantenimientoRemoveBody>) {
    Object.assign(this, objeto);
  }
}
export class DeleteMantenimientoRemoveResponse
  extends PartialType(Mantenimiento)
  implements IDeleteMantenimientoRemoveResponse
{
  constructor(objeto: Partial<DeleteMantenimientoRemoveResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class DeleteMantenimientoRemoveParam
  implements IDeleteMantenimientoRemoveParam
{
  @ApiProperty({
    description: `ID mantenimiento. 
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
  constructor(objeto: Partial<DeleteMantenimientoRemoveParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchMantenimientoUpdateQuery
  implements IPatchMantenimientoUpdateQuery
{
  constructor(objeto: Partial<PatchMantenimientoUpdateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchMantenimientoUpdateBody
  extends PartialType(PostMantenimientoCreateBody)
  implements IPatchMantenimientoUpdateBody
{
  constructor(objeto: Partial<PatchMantenimientoUpdateBody>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchMantenimientoUpdateResponse
  extends PartialType(Mantenimiento)
  implements IPatchMantenimientoUpdateResponse
{
  constructor(objeto: Partial<PatchMantenimientoUpdateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchMantenimientoUpdateParam
  implements IPatchMantenimientoUpdateParam
{
  @ApiProperty({
    description: `ID mantenimiento. 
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
  constructor(objeto: Partial<PatchMantenimientoUpdateParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchMantenimientoToggleQuery
  implements IPatchMantenimientoToggleQuery
{
  constructor(objeto: Partial<PatchMantenimientoToggleQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchMantenimientoToggleBody
  implements IPatchMantenimientoToggleBody
{
  constructor(objeto: Partial<PatchMantenimientoToggleBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchMantenimientoToggleResponse
  extends PartialType(Mantenimiento)
  implements IPatchMantenimientoToggleResponse
{
  constructor(objeto: Partial<PatchMantenimientoToggleResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchMantenimientoToggleParam
  implements IPatchMantenimientoToggleParam
{
  @ApiProperty({
    description: `ID mantenimiento. 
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
  constructor(objeto: Partial<PatchMantenimientoToggleParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchMantenimientoChangeStateQuery
  implements IPatchMantenimientoChangeStateQuery
{
  constructor(objeto: Partial<PatchMantenimientoChangeStateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchMantenimientoChangeStateBody
  implements IPatchMantenimientoChangeStateBody
{
  // @ApiProperty({
  //   description: `ID estado mantenimiento - ESTADO_MANTENIMIENTO. 
  // - Debe ser numérico
  // - Valor mínimo: 1
  // - Debe ser positivo`,
  //   example: 1,
  //   required: true, // IsNotEmpty
  //   type: Number,
  //   minimum: 1,
  // })
  // @IsNotEmpty({ message: 'p_estado_mantenimiento_id es requerido' })
  // @IsNumber({}, { message: 'p_estado_mantenimiento_id debe ser numerico' })
  // p_estado_mantenimiento_id: number;
  // @ApiProperty({
  //   description: `Fecha resolucion. 
  // - Debe ser una fecha válida
  // - Formato: YYYY-MM-DD`,
  //   example: '2023-12-31',
  //   required: true, // IsNotEmpty
  //   type: String,
  // })
  // @IsNotEmpty({ message: 'fecha_resolucion es requerido' })
  // @IsDateString(
  //   {},
  //   { message: 'Formato de fecha_resolucion inválido. Use YYYY-MM-DD' },
  // )
  // @Matches(/^\d{4}-\d{2}-\d{2}$/, {
  //   message: 'Formato de fecha_resolucion inválido. Use YYYY-MM-DD',
  // })
  // fecha_resolucion: string;
  constructor(objeto: Partial<PatchMantenimientoChangeStateBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchMantenimientoChangeStateResponse
  extends PartialType(Mantenimiento)
  implements IPatchMantenimientoChangeStateResponse
{
  constructor(objeto: Partial<PatchMantenimientoChangeStateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchMantenimientoChangeStateParam
  implements IPatchMantenimientoChangeStateParam
{
  @ApiProperty({
    description: `ID mantenimiento. 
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
  constructor(objeto: Partial<PatchMantenimientoChangeStateParam>) {
    Object.assign(this, objeto);
  }
}
