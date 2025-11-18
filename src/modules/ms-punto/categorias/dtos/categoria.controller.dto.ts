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
  ICategoriaEntity,
  IDeleteCategoriaRemoveBody,
  IDeleteCategoriaRemoveParam,
  IDeleteCategoriaRemoveQuery,
  IDeleteCategoriaRemoveResponse,
  IGetCategoriaFindAllBody,
  IGetCategoriaFindAllParam,
  IGetCategoriaFindAllQuery,
  IGetCategoriaFindAllResponse,
  IGetCategoriaFindOneBody,
  IGetCategoriaFindOneParam,
  IGetCategoriaFindOneQuery,
  IGetCategoriaFindOneResponse,
  IPatchCategoriaToggleBody,
  IPatchCategoriaToggleParam,
  IPatchCategoriaToggleQuery,
  IPatchCategoriaToggleResponse,
  IPatchCategoriaUpdateBody,
  IPatchCategoriaUpdateParam,
  IPatchCategoriaUpdateQuery,
  IPatchCategoriaUpdateResponse,
  IPostCategoriaCreateBody,
  IPostCategoriaCreateParam,
  IPostCategoriaCreateQuery,
  IPostCategoriaCreateResponse,
} from '../interfaces';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { Categoria } from './categoria.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { Transform } from 'class-transformer';

export class PostCategoriaCreateQuery implements IPostCategoriaCreateQuery {
  constructor(objeto: Partial<PostCategoriaCreateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostCategoriaCreateBody implements IPostCategoriaCreateBody {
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
    description: `ID parent. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'parent_id es opcional' })
  @IsNumber({}, { message: 'parent_id debe ser numerico' })
  parent_id?: number;

  constructor(objeto: Partial<PostCategoriaCreateBody>) {
    Object.assign(this, objeto);
  }
}
export class PostCategoriaCreateResponse
  extends PartialType(Categoria)
  implements IPostCategoriaCreateResponse
{
  id: number;
  constructor(objeto: Partial<PostCategoriaCreateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PostCategoriaCreateParam implements IPostCategoriaCreateParam {
  constructor(objeto: Partial<PostCategoriaCreateParam>) {
    Object.assign(this, objeto);
  }
}

export class GetCategoriaFindAllQuery
  extends PaginationDto
  implements IGetCategoriaFindAllQuery
{
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Categoria.getExpandFields().join(', ')}`,
    example: Categoria.getExpandFields()[0],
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
    description: `Nivel. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'nivel es opcional' })
  @IsNumber({}, { message: 'nivel debe ser numerico' })
  nivel?: number;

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
    description: `ID parent. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'parent_id es opcional' })
  @IsNumber({}, { message: 'parent_id debe ser numerico' })
  parent_id?: number;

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

  constructor(objeto: Partial<GetCategoriaFindAllQuery>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetCategoriaFindAllBody implements IGetCategoriaFindAllBody {
  constructor(objeto: Partial<GetCategoriaFindAllBody>) {
    Object.assign(this, objeto);
  }
}
export class GetCategoriaFindAllResponse
  extends PartialType(Categoria)
  implements IGetCategoriaFindAllResponse
{
  constructor(objeto: Partial<GetCategoriaFindAllResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetCategoriaFindAllParam implements IGetCategoriaFindAllParam {
  constructor(objeto: Partial<GetCategoriaFindAllParam>) {
    Object.assign(this, objeto);
  }
}

export class GetCategoriaFindOneQuery implements IGetCategoriaFindOneQuery {
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Categoria.getExpandFields().join(', ')}`,
    example: Categoria.getExpandFields()[0],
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
    description: `Nivel. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'nivel es opcional' })
  @IsNumber({}, { message: 'nivel debe ser numerico' })
  nivel?: number;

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
    description: `ID parent. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'parent_id es opcional' })
  @IsNumber({}, { message: 'parent_id debe ser numerico' })
  parent_id?: number;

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
  constructor(objeto: Partial<GetCategoriaFindOneQuery>) {
    Object.assign(this, objeto);
  }
}
export class GetCategoriaFindOneBody implements IGetCategoriaFindOneBody {
  constructor(objeto: Partial<GetCategoriaFindOneBody>) {
    Object.assign(this, objeto);
  }
}
export class GetCategoriaFindOneResponse
  extends Categoria
  implements IGetCategoriaFindOneResponse
{
  constructor(objeto: Partial<ICategoriaEntity>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetCategoriaFindOneParam implements IGetCategoriaFindOneParam {
  @ApiProperty({
    description: `ID categoria. 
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
  constructor(objeto: Partial<GetCategoriaFindOneParam>) {
    Object.assign(this, objeto);
  }
}

export class DeleteCategoriaRemoveQuery implements IDeleteCategoriaRemoveQuery {
  constructor(objeto: Partial<DeleteCategoriaRemoveQuery>) {
    Object.assign(this, objeto);
  }
}
export class DeleteCategoriaRemoveBody implements IDeleteCategoriaRemoveBody {
  constructor(objeto: Partial<DeleteCategoriaRemoveBody>) {
    Object.assign(this, objeto);
  }
}
export class DeleteCategoriaRemoveResponse
  extends PartialType(Categoria)
  implements IDeleteCategoriaRemoveResponse
{
  constructor(objeto: Partial<DeleteCategoriaRemoveResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class DeleteCategoriaRemoveParam implements IDeleteCategoriaRemoveParam {
  @ApiProperty({
    description: `ID categoria. 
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
  constructor(objeto: Partial<DeleteCategoriaRemoveParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchCategoriaUpdateQuery implements IPatchCategoriaUpdateQuery {
  constructor(objeto: Partial<PatchCategoriaUpdateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchCategoriaUpdateBody implements IPatchCategoriaUpdateBody {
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
  constructor(objeto: Partial<PatchCategoriaUpdateBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchCategoriaUpdateResponse
  extends PartialType(Categoria)
  implements IPatchCategoriaUpdateResponse
{
  constructor(objeto: Partial<PatchCategoriaUpdateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchCategoriaUpdateParam implements IPatchCategoriaUpdateParam {
  @ApiProperty({
    description: `ID categoria. 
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
  constructor(objeto: Partial<PatchCategoriaUpdateParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchCategoriaToggleQuery implements IPatchCategoriaToggleQuery {
  constructor(objeto: Partial<PatchCategoriaToggleQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchCategoriaToggleBody implements IPatchCategoriaToggleBody {
  constructor(objeto: Partial<PatchCategoriaToggleBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchCategoriaToggleResponse
  extends PartialType(Categoria)
  implements IPatchCategoriaToggleResponse
{
  constructor(objeto: Partial<PatchCategoriaToggleResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchCategoriaToggleParam implements IPatchCategoriaToggleParam {
  @ApiProperty({
    description: `ID categoria. 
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
  constructor(objeto: Partial<PatchCategoriaToggleParam>) {
    Object.assign(this, objeto);
  }
}
