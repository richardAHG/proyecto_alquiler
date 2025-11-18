import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Matches,
  Min,
  ValidateNested,
} from 'class-validator';
import {
  IDeleteAlquilerRemoveBody,
  IDeleteAlquilerRemoveParam,
  IDeleteAlquilerRemoveQuery,
  IDeleteAlquilerRemoveResponse,
  IEquipoAlquiler,
  IGetAlquilerFindAllBody,
  IGetAlquilerFindAllParam,
  IGetAlquilerFindAllQuery,
  IGetAlquilerFindAllResponse,
  IGetAlquilerFindOneBody,
  IGetAlquilerFindOneParam,
  IGetAlquilerFindOneQuery,
  IGetAlquilerFindOneResponse,
  IPatchAlquilerDevolverBody,
  IPatchAlquilerDevolverParam,
  IPatchAlquilerDevolverQuery,
  IPatchAlquilerToggleBody,
  IPatchAlquilerToggleParam,
  IPatchAlquilerToggleQuery,
  IPatchAlquilerToggleResponse,
  IPatchAlquilerUpdateBody,
  IPatchAlquilerUpdateParam,
  IPatchAlquilerUpdateQuery,
  IPatchAlquilerUpdateResponse,
  IPostAlquilerAlquilarBody,
  IPostAlquilerAlquilarParam,
  IPostAlquilerAlquilarQuery,
  IPostAlquilerAlquilarResponse,
  IPostAlquilerCreateBody,
  IPostAlquilerCreateParam,
  IPostAlquilerCreateQuery,
  IPostAlquilerCreateResponse,
} from '../interfaces';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { Alquiler } from './alquiler.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { Transform, Type } from 'class-transformer';
import { IPatchAlquilerDetalleUpdateResponse } from '../../alquiler_detalle/interfaces';
import { AlquilerDetalle } from '../../alquiler_detalle/dtos';

export class PostAlquilerCreateQuery implements IPostAlquilerCreateQuery {
  constructor(objeto: Partial<PostAlquilerCreateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostAlquilerCreateBody implements IPostAlquilerCreateBody {
  @ApiProperty({
    description: `Sub total. 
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
  @IsNotEmpty({ message: 'sub_total es requerido' })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'sub_total debe ser numérico con hasta 2 decimales' },
  )
  @Min(0, { message: 'sub_total debe ser minimo 0' })
  sub_total: number;

  @ApiProperty({
    description: `FK_ID persona. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'fk_persona_id es requerido' })
  @IsNumber({}, { message: 'fk_persona_id debe ser numerico' })
  fk_persona_id: number;

  @ApiProperty({
    description: `Fecha devolucion. 
  - Debe ser una fecha válida
  - Formato: YYYY-MM-DD`,
    example: '2023-12-31',
    required: true, // IsNotEmpty
    type: String,
  })
  @IsNotEmpty({ message: 'fecha_devolucion es requerido' })
  @IsDateString(
    {},
    { message: 'Formato de fecha_devolucion inválido. Use YYYY-MM-DD' },
  )
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Formato de fecha_devolucion inválido. Use YYYY-MM-DD',
  })
  fecha_devolucion: string;

  constructor(objeto: Partial<PostAlquilerCreateBody>) {
    Object.assign(this, objeto);
  }
}
export class PostAlquilerCreateResponse
  extends PartialType(Alquiler)
  implements IPostAlquilerCreateResponse
{
  id: number;
  constructor(objeto: Partial<PostAlquilerCreateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PostAlquilerCreateParam implements IPostAlquilerCreateParam {
  constructor(objeto: Partial<PostAlquilerCreateParam>) {
    Object.assign(this, objeto);
  }
}

export class GetAlquilerFindAllQuery
  extends PaginationDto
  implements IGetAlquilerFindAllQuery
{
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Alquiler.getExpandFields().join(', ')}`,
    example: Alquiler.getExpandFields()[0],
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'expand es opcional' })
  @IsString({ message: 'expand debe ser cadena' })
  expand?: string;
  expandRepo?: string[];

  @ApiProperty({
    description: `Fecha inicio. 
  - Debe ser una fecha válida
  - Formato: YYYY-MM-DD`,
    example: '2023-12-31',
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'fecha_inicio es opcional' })
  @IsDateString(
    {},
    { message: 'Formato de fecha_inicio inválido. Use YYYY-MM-DD' },
  )
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Formato de fecha_inicio inválido. Use YYYY-MM-DD',
  })
  fecha_inicio?: string;
  @ApiProperty({
    description: `Fecha fin. 
  - Debe ser una fecha válida
  - Formato: YYYY-MM-DD`,
    example: '2023-12-31',
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'fecha_fin es opcional' })
  @IsDateString(
    {},
    { message: 'Formato de fecha_fin inválido. Use YYYY-MM-DD' },
  )
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Formato de fecha_fin inválido. Use YYYY-MM-DD',
  })
  fecha_fin?: string;

  @ApiProperty({
    description: `FK_ID persona. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'fk_persona_id es opcional' })
  @IsNumber({}, { message: 'fk_persona_id debe ser numerico' })
  fk_persona_id?: number;
  @ApiProperty({
    description: `ID estado alquiler - ESTADO_ALQUILER. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'p_estado_alquiler_id es opcional' })
  @IsNumber({}, { message: 'p_estado_alquiler_id debe ser numerico' })
  p_estado_alquiler_id?: number;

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

  constructor(objeto: Partial<GetAlquilerFindAllQuery>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetAlquilerFindAllBody implements IGetAlquilerFindAllBody {
  constructor(objeto: Partial<GetAlquilerFindAllBody>) {
    Object.assign(this, objeto);
  }
}
export class GetAlquilerFindAllResponse
  extends PartialType(Alquiler)
  implements IGetAlquilerFindAllResponse
{
  constructor(objeto: Partial<GetAlquilerFindAllResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetAlquilerFindAllParam implements IGetAlquilerFindAllParam {
  constructor(objeto: Partial<GetAlquilerFindAllParam>) {
    Object.assign(this, objeto);
  }
}

export class GetAlquilerFindOneQuery implements IGetAlquilerFindOneQuery {
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Alquiler.getExpandFields().join(', ')}`,
    example: Alquiler.getExpandFields()[0],
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'expand es opcional' })
  @IsString({ message: 'expand debe ser cadena' })
  expand?: string;
  expandRepo?: string[];

  @ApiProperty({
    description: `FK_ID persona. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'fk_persona_id es opcional' })
  @IsNumber({}, { message: 'fk_persona_id debe ser numerico' })
  fk_persona_id?: number;
  @ApiProperty({
    description: `ID estado alquiler - ESTADO_ALQUILER. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'p_estado_alquiler_id es opcional' })
  @IsNumber({}, { message: 'p_estado_alquiler_id debe ser numerico' })
  p_estado_alquiler_id?: number;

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
  constructor(objeto: Partial<GetAlquilerFindOneQuery>) {
    Object.assign(this, objeto);
  }
}
export class GetAlquilerFindOneBody implements IGetAlquilerFindOneBody {
  constructor(objeto: Partial<GetAlquilerFindOneBody>) {
    Object.assign(this, objeto);
  }
}
export class GetAlquilerFindOneResponse
  extends PartialType(Alquiler)
  implements IGetAlquilerFindOneResponse
{
  constructor(objeto: Partial<GetAlquilerFindOneResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetAlquilerFindOneParam implements IGetAlquilerFindOneParam {
  @ApiProperty({
    description: `ID alquiler. 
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
  constructor(objeto: Partial<GetAlquilerFindOneParam>) {
    Object.assign(this, objeto);
  }
}

export class DeleteAlquilerRemoveQuery implements IDeleteAlquilerRemoveQuery {
  constructor(objeto: Partial<DeleteAlquilerRemoveQuery>) {
    Object.assign(this, objeto);
  }
}
export class DeleteAlquilerRemoveBody implements IDeleteAlquilerRemoveBody {
  constructor(objeto: Partial<DeleteAlquilerRemoveBody>) {
    Object.assign(this, objeto);
  }
}
export class DeleteAlquilerRemoveResponse
  extends PartialType(Alquiler)
  implements IDeleteAlquilerRemoveResponse
{
  constructor(objeto: Partial<DeleteAlquilerRemoveResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class DeleteAlquilerRemoveParam implements IDeleteAlquilerRemoveParam {
  @ApiProperty({
    description: `ID alquiler. 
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
  constructor(objeto: Partial<DeleteAlquilerRemoveParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchAlquilerUpdateQuery implements IPatchAlquilerUpdateQuery {
  constructor(objeto: Partial<PatchAlquilerUpdateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerUpdateBody
  extends PartialType(PostAlquilerCreateBody)
  implements IPatchAlquilerUpdateBody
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
  constructor(objeto: Partial<PatchAlquilerUpdateBody>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerUpdateResponse
  extends PartialType(Alquiler)
  implements IPatchAlquilerUpdateResponse
{
  constructor(objeto: Partial<PatchAlquilerUpdateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerUpdateParam implements IPatchAlquilerUpdateParam {
  @ApiProperty({
    description: `ID alquiler. 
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
  constructor(objeto: Partial<PatchAlquilerUpdateParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchAlquilerToggleQuery implements IPatchAlquilerToggleQuery {
  constructor(objeto: Partial<PatchAlquilerToggleQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerToggleBody implements IPatchAlquilerToggleBody {
  constructor(objeto: Partial<PatchAlquilerToggleBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerToggleResponse
  extends PartialType(Alquiler)
  implements IPatchAlquilerToggleResponse
{
  constructor(objeto: Partial<PatchAlquilerToggleResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerToggleParam implements IPatchAlquilerToggleParam {
  @ApiProperty({
    description: `ID alquiler. 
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
  constructor(objeto: Partial<PatchAlquilerToggleParam>) {
    Object.assign(this, objeto);
  }
}

export class PostAlquilerAlquilarQuery implements IPostAlquilerAlquilarQuery {
  constructor(objeto: Partial<PostAlquilerAlquilarQuery>) {
    Object.assign(this, objeto);
  }
}

export class EquipoAlquiler implements IEquipoAlquiler {
  @ApiProperty({
    description: `ID equipo. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'equipo_id es requerido' })
  @IsNumber({}, { message: 'equipo_id debe ser numerico' })
  @IsPositive({ message: 'equipo_id debe ser numérico positivo' })
  equipo_id: number;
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
  @IsPositive({ message: 'cantidad debe ser numérico positivo' })
  cantidad: number;
  equipo_precio?: number;
}

export class PostAlquilerAlquilarBody implements IPostAlquilerAlquilarBody {
  @ApiProperty({
    description: `[Equipos a alquilar]. 
      - Debe ser un array de objetos EquipoAlquiler
      - Mínimo 1 item requerido
      - Máximo 100 items permitidos`,
    example: [{ equipo_id: 1, cantidad: 1 }],
    required: true, // IsNotEmpty
    type: [EquipoAlquiler], // Notación array para Swagger
    isArray: true, // Especifica que es un array
  })
  @IsNotEmpty({ message: 'equipos_alquiler es requerido' })
  @IsArray({ message: 'equipos_alquiler debe ser array' })
  @ArrayMinSize(1, { message: 'equipos_alquiler debe incluir al menos 1 item' })
  @ValidateNested({
    each: true, // Validar cada elemento del array
    message: 'Item(s) de equipos_alquiler no son validos',
  })
  @Type(() => EquipoAlquiler) // Transforma cada elemento
  equipos_alquiler: EquipoAlquiler[];
  @ApiProperty({
    description: `Fecha devolucion. 
  - Debe ser una fecha válida
  - Formato: YYYY-MM-DD`,
    example: '2023-12-31',
    required: true, // IsNotEmpty
    type: String,
  })
  @IsNotEmpty({ message: 'fecha_devolucion es requerido' })
  @IsDateString(
    {},
    { message: 'Formato de fecha_devolucion inválido. Use YYYY-MM-DD' },
  )
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Formato de fecha_devolucion inválido. Use YYYY-MM-DD',
  })
  fecha_devolucion: string;
  constructor(objeto: Partial<PostAlquilerAlquilarBody>) {
    Object.assign(this, objeto);
  }
}
export class PostAlquilerAlquilarResponse
  extends PartialType(Alquiler)
  implements IPostAlquilerAlquilarResponse
{
  constructor(objeto: Partial<PostAlquilerAlquilarResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PostAlquilerAlquilarParam implements IPostAlquilerAlquilarParam {
  constructor(objeto: Partial<PostAlquilerAlquilarParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchAlquilerDevolverQuery implements IPatchAlquilerDevolverQuery {
  constructor(objeto: Partial<PatchAlquilerDevolverQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerDevolverBody implements IPatchAlquilerDevolverBody {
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
    description: `ID alquiler detalle. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'alquiler_detalle_id es requerido' })
  @IsNumber({}, { message: 'alquiler_detalle_id debe ser numerico' })
  alquiler_detalle_id: number;
  @ApiProperty({
    description: `Cantidad retornada. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'cantidad_retornada es requerido' })
  @IsNumber({}, { message: 'cantidad_retornada debe ser numerico' })
  cantidad_retornada: number;
  constructor(objeto: Partial<PatchAlquilerDevolverBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerDevolverResponse
  extends PartialType(AlquilerDetalle)
  implements IPatchAlquilerDetalleUpdateResponse
{
  constructor(objeto: Partial<PatchAlquilerDevolverResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchAlquilerDevolverParam implements IPatchAlquilerDevolverParam {
  constructor(objeto: Partial<PatchAlquilerDevolverParam>) {
    Object.assign(this, objeto);
  }
}
