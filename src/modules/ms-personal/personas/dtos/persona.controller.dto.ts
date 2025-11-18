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
  IDeletePersonaRemoveBody,
  IDeletePersonaRemoveParam,
  IDeletePersonaRemoveQuery,
  IDeletePersonaRemoveResponse,
  IGetPersonaFindAllBody,
  IGetPersonaFindAllParam,
  IGetPersonaFindAllQuery,
  IGetPersonaFindAllResponse,
  IGetPersonaFindOneBody,
  IGetPersonaFindOneParam,
  IGetPersonaFindOneQuery,
  IGetPersonaFindOneResponse,
  IPatchPersonaToggleBody,
  IPatchPersonaToggleParam,
  IPatchPersonaToggleQuery,
  IPatchPersonaToggleResponse,
  IPatchPersonaUpdateBody,
  IPatchPersonaUpdateParam,
  IPatchPersonaUpdateQuery,
  IPatchPersonaUpdateResponse,
  IPostPersonaCreateBody,
  IPostPersonaCreateParam,
  IPostPersonaCreateQuery,
  IPostPersonaCreateResponse,
} from '../interfaces';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { Persona } from './persona.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { Transform } from 'class-transformer';

export class PostPersonaCreateQuery implements IPostPersonaCreateQuery {
  constructor(objeto: Partial<PostPersonaCreateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostPersonaCreateBody implements IPostPersonaCreateBody {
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
    description: `Apellido paterno. 
  - Debe ser cadena`,
    example: 'prueba',
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'apellido_paterno es opcional' })
  @IsString({ message: 'apellido_paterno debe ser cadena' })
  apellido_paterno?: string;
  @ApiProperty({
    description: `Apellido materno. 
  - Debe ser cadena`,
    example: 'prueba',
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'apellido_materno es opcional' })
  @IsString({ message: 'apellido_materno debe ser cadena' })
  apellido_materno?: string;
  @ApiProperty({
    description: `Nro. Documento. 
  - Debe ser cadena`,
    example: 'prueba',
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'numero_documento es opcional' })
  @IsString({ message: 'numero_documento debe ser cadena' })
  numero_documento?: string;
  @ApiProperty({
    description: `Correo. 
  - Debe ser cadena`,
    example: 'prueba',
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'correo es opcional' })
  @IsString({ message: 'correo debe ser cadena' })
  correo?: string;
  @ApiProperty({
    description: `Direccion. 
  - Debe ser cadena`,
    example: 'prueba',
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'direccion es opcional' })
  @IsString({ message: 'direccion debe ser cadena' })
  direccion?: string;

  @ApiProperty({
    description: `ID documento - TIPO_DOCUMENTO. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'p_documento_id es opcional' })
  @IsNumber({}, { message: 'p_documento_id debe ser numerico' })
  p_documento_id?: number;

  constructor(objeto: Partial<PostPersonaCreateBody>) {
    Object.assign(this, objeto);
  }
}
export class PostPersonaCreateResponse
  extends PartialType(Persona)
  implements IPostPersonaCreateResponse
{
  id: number;
  constructor(objeto: Partial<PostPersonaCreateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PostPersonaCreateParam implements IPostPersonaCreateParam {
  constructor(objeto: Partial<PostPersonaCreateParam>) {
    Object.assign(this, objeto);
  }
}

export class GetPersonaFindAllQuery
  extends PaginationDto
  implements IGetPersonaFindAllQuery
{
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Persona.getExpandFields().join(', ')}`,
    example: Persona.getExpandFields()[0],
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
    description: `ID documento - TIPO_DOCUMENTO. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'p_documento_id es opcional' })
  @IsNumber({}, { message: 'p_documento_id debe ser numerico' })
  p_documento_id?: number;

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

  constructor(objeto: Partial<GetPersonaFindAllQuery>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetPersonaFindAllBody implements IGetPersonaFindAllBody {
  constructor(objeto: Partial<GetPersonaFindAllBody>) {
    Object.assign(this, objeto);
  }
}
export class GetPersonaFindAllResponse
  extends PartialType(Persona)
  implements IGetPersonaFindAllResponse
{
  constructor(objeto: Partial<GetPersonaFindAllResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetPersonaFindAllParam implements IGetPersonaFindAllParam {
  constructor(objeto: Partial<GetPersonaFindAllParam>) {
    Object.assign(this, objeto);
  }
}

export class GetPersonaFindOneQuery implements IGetPersonaFindOneQuery {
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Persona.getExpandFields().join(', ')}`,
    example: Persona.getExpandFields()[0],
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
    description: `ID documento - TIPO_DOCUMENTO. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'p_documento_id es opcional' })
  @IsNumber({}, { message: 'p_documento_id debe ser numerico' })
  p_documento_id?: number;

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
  constructor(objeto: Partial<GetPersonaFindOneQuery>) {
    Object.assign(this, objeto);
  }
}
export class GetPersonaFindOneBody implements IGetPersonaFindOneBody {
  constructor(objeto: Partial<GetPersonaFindOneBody>) {
    Object.assign(this, objeto);
  }
}
export class GetPersonaFindOneResponse
  extends PartialType(Persona)
  implements IGetPersonaFindOneResponse
{
  constructor(objeto: Partial<GetPersonaFindOneResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetPersonaFindOneParam implements IGetPersonaFindOneParam {
  @ApiProperty({
    description: `ID persona. 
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
  constructor(objeto: Partial<GetPersonaFindOneParam>) {
    Object.assign(this, objeto);
  }
}

export class DeletePersonaRemoveQuery implements IDeletePersonaRemoveQuery {
  constructor(objeto: Partial<DeletePersonaRemoveQuery>) {
    Object.assign(this, objeto);
  }
}
export class DeletePersonaRemoveBody implements IDeletePersonaRemoveBody {
  constructor(objeto: Partial<DeletePersonaRemoveBody>) {
    Object.assign(this, objeto);
  }
}
export class DeletePersonaRemoveResponse
  extends PartialType(Persona)
  implements IDeletePersonaRemoveResponse
{
  constructor(objeto: Partial<DeletePersonaRemoveResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class DeletePersonaRemoveParam implements IDeletePersonaRemoveParam {
  @ApiProperty({
    description: `ID persona. 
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
  constructor(objeto: Partial<DeletePersonaRemoveParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchPersonaUpdateQuery implements IPatchPersonaUpdateQuery {
  constructor(objeto: Partial<PatchPersonaUpdateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchPersonaUpdateBody
  extends PartialType(PostPersonaCreateBody)
  implements IPatchPersonaUpdateBody
{
  constructor(objeto: Partial<PatchPersonaUpdateBody>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchPersonaUpdateResponse
  extends PartialType(Persona)
  implements IPatchPersonaUpdateResponse
{
  constructor(objeto: Partial<PatchPersonaUpdateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchPersonaUpdateParam implements IPatchPersonaUpdateParam {
  @ApiProperty({
    description: `ID persona. 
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
  constructor(objeto: Partial<PatchPersonaUpdateParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchPersonaToggleQuery implements IPatchPersonaToggleQuery {
  constructor(objeto: Partial<PatchPersonaToggleQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchPersonaToggleBody implements IPatchPersonaToggleBody {
  constructor(objeto: Partial<PatchPersonaToggleBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchPersonaToggleResponse
  extends PartialType(Persona)
  implements IPatchPersonaToggleResponse
{
  constructor(objeto: Partial<PatchPersonaToggleResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchPersonaToggleParam implements IPatchPersonaToggleParam {
  @ApiProperty({
    description: `ID persona. 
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
  constructor(objeto: Partial<PatchPersonaToggleParam>) {
    Object.assign(this, objeto);
  }
}
