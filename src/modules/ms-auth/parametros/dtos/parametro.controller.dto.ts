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
  IDeleteParametroRemoveBody,
  IDeleteParametroRemoveParam,
  IDeleteParametroRemoveQuery,
  IDeleteParametroRemoveResponse,
  IGetParametroFindAllBody,
  IGetParametroFindAllParam,
  IGetParametroFindAllQuery,
  IGetParametroFindAllResponse,
  IGetParametroFindOneBody,
  IGetParametroFindOneParam,
  IGetParametroFindOneQuery,
  IGetParametroFindOneResponse,
  IPatchParametroToggleBody,
  IPatchParametroToggleParam,
  IPatchParametroToggleQuery,
  IPatchParametroToggleResponse,
  IPatchParametroUpdateBody,
  IPatchParametroUpdateParam,
  IPatchParametroUpdateQuery,
  IPatchParametroUpdateResponse,
  IPostParametroCreateBody,
  IPostParametroCreateParam,
  IPostParametroCreateQuery,
  IPostParametroCreateResponse,
} from '../interfaces';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { Parametro } from './parametro.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { Transform } from 'class-transformer';

export class PostParametroCreateQuery implements IPostParametroCreateQuery {
  constructor(objeto: Partial<PostParametroCreateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostParametroCreateBody implements IPostParametroCreateBody {
  @ApiProperty({
    description: `Grupo. 
  - Debe ser cadena`,
    example: 'prueba',
    required: true, // IsNotEmpty
    type: String,
  })
  @IsNotEmpty({ message: 'grupo es requerido' })
  @IsString({ message: 'grupo debe ser cadena' })
  grupo: string;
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

  constructor(objeto: Partial<PostParametroCreateBody>) {
    Object.assign(this, objeto);
  }
}
export class PostParametroCreateResponse
  extends PartialType(Parametro)
  implements IPostParametroCreateResponse
{
  id: number;
  constructor(objeto: Partial<PostParametroCreateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PostParametroCreateParam implements IPostParametroCreateParam {
  constructor(objeto: Partial<PostParametroCreateParam>) {
    Object.assign(this, objeto);
  }
}

export class GetParametroFindAllQuery
  extends PaginationDto
  implements IGetParametroFindAllQuery
{
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Parametro.getExpandFields().join(', ')}`,
    example: Parametro.getExpandFields()[0],
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'expand es opcional' })
  @IsString({ message: 'expand debe ser cadena' })
  expand?: string;
  expandRepo?: string[];

  @ApiProperty({
    description: `Grupo. 
  - Debe ser cadena`,
    example: 'prueba',
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'grupo es opcional' })
  @IsString({ message: 'grupo debe ser cadena' })
  grupo?: string;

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

  constructor(objeto: Partial<GetParametroFindAllQuery>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetParametroFindAllBody implements IGetParametroFindAllBody {
  constructor(objeto: Partial<GetParametroFindAllBody>) {
    Object.assign(this, objeto);
  }
}
export class GetParametroFindAllResponse
  extends PartialType(Parametro)
  implements IGetParametroFindAllResponse
{
  constructor(objeto: Partial<GetParametroFindAllResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetParametroFindAllParam implements IGetParametroFindAllParam {
  constructor(objeto: Partial<GetParametroFindAllParam>) {
    Object.assign(this, objeto);
  }
}

export class GetParametroFindOneQuery implements IGetParametroFindOneQuery {
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Parametro.getExpandFields().join(', ')}`,
    example: Parametro.getExpandFields()[0],
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'expand es opcional' })
  @IsString({ message: 'expand debe ser cadena' })
  expand?: string;
  expandRepo?: string[];

  @ApiProperty({
    description: `Grupo. 
  - Debe ser cadena`,
    example: 'prueba',
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'grupo es opcional' })
  @IsString({ message: 'grupo debe ser cadena' })
  grupo?: string;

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
  constructor(objeto: Partial<GetParametroFindOneQuery>) {
    Object.assign(this, objeto);
  }
}
export class GetParametroFindOneBody implements IGetParametroFindOneBody {
  constructor(objeto: Partial<GetParametroFindOneBody>) {
    Object.assign(this, objeto);
  }
}
export class GetParametroFindOneResponse
  extends PartialType(Parametro)
  implements IGetParametroFindOneResponse
{
  constructor(objeto: Partial<GetParametroFindOneResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetParametroFindOneParam implements IGetParametroFindOneParam {
  @ApiProperty({
    description: `ID parametro. 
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
  constructor(objeto: Partial<GetParametroFindOneParam>) {
    Object.assign(this, objeto);
  }
}

export class DeleteParametroRemoveQuery implements IDeleteParametroRemoveQuery {
  constructor(objeto: Partial<DeleteParametroRemoveQuery>) {
    Object.assign(this, objeto);
  }
}
export class DeleteParametroRemoveBody implements IDeleteParametroRemoveBody {
  constructor(objeto: Partial<DeleteParametroRemoveBody>) {
    Object.assign(this, objeto);
  }
}
export class DeleteParametroRemoveResponse
  extends PartialType(Parametro)
  implements IDeleteParametroRemoveResponse
{
  constructor(objeto: Partial<DeleteParametroRemoveResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class DeleteParametroRemoveParam implements IDeleteParametroRemoveParam {
  @ApiProperty({
    description: `ID parametro. 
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
  constructor(objeto: Partial<DeleteParametroRemoveParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchParametroUpdateQuery implements IPatchParametroUpdateQuery {
  constructor(objeto: Partial<PatchParametroUpdateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchParametroUpdateBody
  extends PartialType(PostParametroCreateBody)
  implements IPatchParametroUpdateBody
{
  constructor(objeto: Partial<PatchParametroUpdateBody>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchParametroUpdateResponse
  extends PartialType(Parametro)
  implements IPatchParametroUpdateResponse
{
  constructor(objeto: Partial<PatchParametroUpdateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchParametroUpdateParam implements IPatchParametroUpdateParam {
  @ApiProperty({
    description: `ID parametro. 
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
  constructor(objeto: Partial<PatchParametroUpdateParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchParametroToggleQuery implements IPatchParametroToggleQuery {
  constructor(objeto: Partial<PatchParametroToggleQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchParametroToggleBody implements IPatchParametroToggleBody {
  constructor(objeto: Partial<PatchParametroToggleBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchParametroToggleResponse
  extends PartialType(Parametro)
  implements IPatchParametroToggleResponse
{
  constructor(objeto: Partial<PatchParametroToggleResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchParametroToggleParam implements IPatchParametroToggleParam {
  @ApiProperty({
    description: `ID parametro. 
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
  constructor(objeto: Partial<PatchParametroToggleParam>) {
    Object.assign(this, objeto);
  }
}
