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
  IDeleteEquipoRemoveBody,
  IDeleteEquipoRemoveParam,
  IDeleteEquipoRemoveQuery,
  IDeleteEquipoRemoveResponse,
  IGetEquipoFindAllBody,
  IGetEquipoFindAllParam,
  IGetEquipoFindAllQuery,
  IGetEquipoFindAllResponse,
  IGetEquipoFindOneBody,
  IGetEquipoFindOneParam,
  IGetEquipoFindOneQuery,
  IGetEquipoFindOneResponse,
  IPatchEquipoToggleBody,
  IPatchEquipoToggleParam,
  IPatchEquipoToggleQuery,
  IPatchEquipoToggleResponse,
  IPatchEquipoUpdateBody,
  IPatchEquipoUpdateParam,
  IPatchEquipoUpdateQuery,
  IPatchEquipoUpdateResponse,
  IPostEquipoCreateBody,
  IPostEquipoCreateParam,
  IPostEquipoCreateQuery,
  IPostEquipoCreateResponse,
} from '../interfaces';
import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { Equipo } from './equipo.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { Transform } from 'class-transformer';

export class PostEquipoCreateQuery implements IPostEquipoCreateQuery {
  constructor(objeto: Partial<PostEquipoCreateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostEquipoCreateBody implements IPostEquipoCreateBody {
  @ApiProperty({
    description: `Nombre. 
  - Debe ser cadena`,
    example: 'prueba',
    required: true, // IsNotEmpty
    type: String,
  })
  @IsNotEmpty({ message: 'nombre es requerido' })
  @IsString({ message: 'nombre debe ser cadena' })
  nombre: string;
  file?: string;

  @ApiProperty({
    description: 'File',
    type: 'string',
    format: 'binary',
    required: false,
    example: 'foto_banner.png',
  })
  @IsOptional({ message: 'file es opcional' })
  file_file?: Express.Multer.File;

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
    description: `Stock. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'stock es requerido' })
  @IsNumber({}, { message: 'stock debe ser numerico' })
  stock: number;
  @ApiProperty({
    description: `Stock disponible. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'stock_disponible es requerido' })
  @IsNumber({}, { message: 'stock_disponible debe ser numerico' })
  stock_disponible: number;
  @ApiProperty({
    description: `Orden. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'orden es opcional' })
  @IsNumber({}, { message: 'orden debe ser numerico' })
  orden?: number;

  @ApiProperty({
    description: `FK_ID categoria. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'fk_categoria_id es requerido' })
  @IsNumber({}, { message: 'fk_categoria_id debe ser numerico' })
  fk_categoria_id: number;
  fk_persona_id?: number;

  constructor(objeto: Partial<PostEquipoCreateBody>) {
    Object.assign(this, objeto);
  }
}
export class PostEquipoCreateResponse
  extends PartialType(Equipo)
  implements IPostEquipoCreateResponse
{
  id: number;
  constructor(objeto: Partial<PostEquipoCreateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PostEquipoCreateParam implements IPostEquipoCreateParam {
  constructor(objeto: Partial<PostEquipoCreateParam>) {
    Object.assign(this, objeto);
  }
}

export class GetEquipoFindAllQuery
  extends PaginationDto
  implements IGetEquipoFindAllQuery
{
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Equipo.getExpandFields().join(', ')}`,
    example: Equipo.getExpandFields()[0],
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'expand es opcional' })
  @IsString({ message: 'expand debe ser cadena' })
  expand?: string;
  expandRepo?: string[];

  @ApiProperty({
    description: `Nombre. 
  - Debe ser cadena`,
    example: 'prueba',
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'nombre es opcional' })
  @IsString({ message: 'nombre debe ser cadena' })
  nombre?: string;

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
    description: `FK_ID categoria. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'fk_categoria_id es opcional' })
  @IsNumber({}, { message: 'fk_categoria_id debe ser numerico' })
  fk_categoria_id?: number;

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

  constructor(objeto: Partial<GetEquipoFindAllQuery>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetEquipoFindAllBody implements IGetEquipoFindAllBody {
  constructor(objeto: Partial<GetEquipoFindAllBody>) {
    Object.assign(this, objeto);
  }
}
export class GetEquipoFindAllResponse
  extends PartialType(Equipo)
  implements IGetEquipoFindAllResponse
{
  constructor(objeto: Partial<GetEquipoFindAllResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetEquipoFindAllParam implements IGetEquipoFindAllParam {
  constructor(objeto: Partial<GetEquipoFindAllParam>) {
    Object.assign(this, objeto);
  }
}

export class GetEquipoFindOneQuery implements IGetEquipoFindOneQuery {
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Equipo.getExpandFields().join(', ')}`,
    example: Equipo.getExpandFields()[0],
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'expand es opcional' })
  @IsString({ message: 'expand debe ser cadena' })
  expand?: string;
  expandRepo?: string[];

  @ApiProperty({
    description: `Nombre. 
  - Debe ser cadena`,
    example: 'prueba',
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'nombre es opcional' })
  @IsString({ message: 'nombre debe ser cadena' })
  nombre?: string;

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
    description: `FK_ID categoria. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'fk_categoria_id es opcional' })
  @IsNumber({}, { message: 'fk_categoria_id debe ser numerico' })
  fk_categoria_id?: number;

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
  constructor(objeto: Partial<GetEquipoFindOneQuery>) {
    Object.assign(this, objeto);
  }
}
export class GetEquipoFindOneBody implements IGetEquipoFindOneBody {
  constructor(objeto: Partial<GetEquipoFindOneBody>) {
    Object.assign(this, objeto);
  }
}
export class GetEquipoFindOneResponse
  extends PartialType(Equipo)
  implements IGetEquipoFindOneResponse
{
  constructor(objeto: Partial<GetEquipoFindOneResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetEquipoFindOneParam implements IGetEquipoFindOneParam {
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
  @IsNotEmpty({ message: 'id es requerido' })
  @IsNumber({}, { message: 'id debe ser numerico' })
  @IsPositive({ message: 'id debe ser numérico positivo' })
  id: number;
  constructor(objeto: Partial<GetEquipoFindOneParam>) {
    Object.assign(this, objeto);
  }
}

export class DeleteEquipoRemoveQuery implements IDeleteEquipoRemoveQuery {
  constructor(objeto: Partial<DeleteEquipoRemoveQuery>) {
    Object.assign(this, objeto);
  }
}
export class DeleteEquipoRemoveBody implements IDeleteEquipoRemoveBody {
  constructor(objeto: Partial<DeleteEquipoRemoveBody>) {
    Object.assign(this, objeto);
  }
}
export class DeleteEquipoRemoveResponse
  extends PartialType(Equipo)
  implements IDeleteEquipoRemoveResponse
{
  constructor(objeto: Partial<DeleteEquipoRemoveResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class DeleteEquipoRemoveParam implements IDeleteEquipoRemoveParam {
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
  @IsNotEmpty({ message: 'id es requerido' })
  @IsNumber({}, { message: 'id debe ser numerico' })
  @IsPositive({ message: 'id debe ser numérico positivo' })
  id: number;
  constructor(objeto: Partial<DeleteEquipoRemoveParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchEquipoUpdateQuery implements IPatchEquipoUpdateQuery {
  constructor(objeto: Partial<PatchEquipoUpdateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchEquipoUpdateBody
  extends OmitType(PartialType(PostEquipoCreateBody), ['fk_persona_id'])
  implements IPatchEquipoUpdateBody
{
  constructor(objeto: Partial<PatchEquipoUpdateBody>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchEquipoUpdateResponse
  extends PartialType(Equipo)
  implements IPatchEquipoUpdateResponse
{
  constructor(objeto: Partial<PatchEquipoUpdateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchEquipoUpdateParam implements IPatchEquipoUpdateParam {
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
  @IsNotEmpty({ message: 'id es requerido' })
  @IsNumber({}, { message: 'id debe ser numerico' })
  @IsPositive({ message: 'id debe ser numérico positivo' })
  id: number;
  constructor(objeto: Partial<PatchEquipoUpdateParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchEquipoToggleQuery implements IPatchEquipoToggleQuery {
  constructor(objeto: Partial<PatchEquipoToggleQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchEquipoToggleBody implements IPatchEquipoToggleBody {
  constructor(objeto: Partial<PatchEquipoToggleBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchEquipoToggleResponse
  extends PartialType(Equipo)
  implements IPatchEquipoToggleResponse
{
  constructor(objeto: Partial<PatchEquipoToggleResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchEquipoToggleParam implements IPatchEquipoToggleParam {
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
  @IsNotEmpty({ message: 'id es requerido' })
  @IsNumber({}, { message: 'id debe ser numerico' })
  @IsPositive({ message: 'id debe ser numérico positivo' })
  id: number;
  constructor(objeto: Partial<PatchEquipoToggleParam>) {
    Object.assign(this, objeto);
  }
}
