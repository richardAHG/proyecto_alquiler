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
  IDeletePersonaRolRemoveBody,
  IDeletePersonaRolRemoveParam,
  IDeletePersonaRolRemoveQuery,
  IDeletePersonaRolRemoveResponse,
  IGetPersonaRolFindAllBody,
  IGetPersonaRolFindAllParam,
  IGetPersonaRolFindAllQuery,
  IGetPersonaRolFindAllResponse,
  IGetPersonaRolFindOneBody,
  IGetPersonaRolFindOneParam,
  IGetPersonaRolFindOneQuery,
  IGetPersonaRolFindOneResponse,
  IPatchPersonaRolToggleBody,
  IPatchPersonaRolToggleParam,
  IPatchPersonaRolToggleQuery,
  IPatchPersonaRolToggleResponse,
  IPatchPersonaRolUpdateBody,
  IPatchPersonaRolUpdateParam,
  IPatchPersonaRolUpdateQuery,
  IPatchPersonaRolUpdateResponse,
  IPostPersonaRolCreateBody,
  IPostPersonaRolCreateParam,
  IPostPersonaRolCreateQuery,
  IPostPersonaRolCreateResponse,
} from '../interfaces';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { PersonaRol } from './persona_rol.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { Transform } from 'class-transformer';

export class PostPersonaRolCreateQuery implements IPostPersonaRolCreateQuery {
  constructor(objeto: Partial<PostPersonaRolCreateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostPersonaRolCreateBody implements IPostPersonaRolCreateBody {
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
    description: `FK_ID rol. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: true, // IsNotEmpty
    type: Number,
    minimum: 1,
  })
  @IsNotEmpty({ message: 'fk_rol_id es requerido' })
  @IsNumber({}, { message: 'fk_rol_id debe ser numerico' })
  fk_rol_id: number;

  constructor(objeto: Partial<PostPersonaRolCreateBody>) {
    Object.assign(this, objeto);
  }
}
export class PostPersonaRolCreateResponse
  extends PartialType(PersonaRol)
  implements IPostPersonaRolCreateResponse
{
  id: number;
  constructor(objeto: Partial<PostPersonaRolCreateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PostPersonaRolCreateParam implements IPostPersonaRolCreateParam {
  constructor(objeto: Partial<PostPersonaRolCreateParam>) {
    Object.assign(this, objeto);
  }
}

export class GetPersonaRolFindAllQuery
  extends PaginationDto
  implements IGetPersonaRolFindAllQuery
{
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${PersonaRol.getExpandFields().join(', ')}`,
    example: PersonaRol.getExpandFields()[0],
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
    description: `FK_ID rol. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'fk_rol_id es opcional' })
  @IsNumber({}, { message: 'fk_rol_id debe ser numerico' })
  fk_rol_id?: number;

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

  constructor(objeto: Partial<GetPersonaRolFindAllQuery>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetPersonaRolFindAllBody implements IGetPersonaRolFindAllBody {
  constructor(objeto: Partial<GetPersonaRolFindAllBody>) {
    Object.assign(this, objeto);
  }
}
export class GetPersonaRolFindAllResponse
  extends PartialType(PersonaRol)
  implements IGetPersonaRolFindAllResponse
{
  constructor(objeto: Partial<GetPersonaRolFindAllResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetPersonaRolFindAllParam implements IGetPersonaRolFindAllParam {
  constructor(objeto: Partial<GetPersonaRolFindAllParam>) {
    Object.assign(this, objeto);
  }
}

export class GetPersonaRolFindOneQuery implements IGetPersonaRolFindOneQuery {
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${PersonaRol.getExpandFields().join(', ')}`,
    example: PersonaRol.getExpandFields()[0],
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
    description: `FK_ID rol. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'fk_rol_id es opcional' })
  @IsNumber({}, { message: 'fk_rol_id debe ser numerico' })
  fk_rol_id?: number;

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
  constructor(objeto: Partial<GetPersonaRolFindOneQuery>) {
    Object.assign(this, objeto);
  }
}
export class GetPersonaRolFindOneBody implements IGetPersonaRolFindOneBody {
  constructor(objeto: Partial<GetPersonaRolFindOneBody>) {
    Object.assign(this, objeto);
  }
}
export class GetPersonaRolFindOneResponse
  extends PartialType(PersonaRol)
  implements IGetPersonaRolFindOneResponse
{
  constructor(objeto: Partial<GetPersonaRolFindOneResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetPersonaRolFindOneParam implements IGetPersonaRolFindOneParam {
  @ApiProperty({
    description: `ID persona-rol. 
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
  constructor(objeto: Partial<GetPersonaRolFindOneParam>) {
    Object.assign(this, objeto);
  }
}

export class DeletePersonaRolRemoveQuery
  implements IDeletePersonaRolRemoveQuery
{
  constructor(objeto: Partial<DeletePersonaRolRemoveQuery>) {
    Object.assign(this, objeto);
  }
}
export class DeletePersonaRolRemoveBody implements IDeletePersonaRolRemoveBody {
  constructor(objeto: Partial<DeletePersonaRolRemoveBody>) {
    Object.assign(this, objeto);
  }
}
export class DeletePersonaRolRemoveResponse
  extends PartialType(PersonaRol)
  implements IDeletePersonaRolRemoveResponse
{
  constructor(objeto: Partial<DeletePersonaRolRemoveResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class DeletePersonaRolRemoveParam
  implements IDeletePersonaRolRemoveParam
{
  @ApiProperty({
    description: `ID persona-rol. 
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
  constructor(objeto: Partial<DeletePersonaRolRemoveParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchPersonaRolUpdateQuery implements IPatchPersonaRolUpdateQuery {
  constructor(objeto: Partial<PatchPersonaRolUpdateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchPersonaRolUpdateBody
  extends PartialType(PostPersonaRolCreateBody)
  implements IPatchPersonaRolUpdateBody
{
  constructor(objeto: Partial<PatchPersonaRolUpdateBody>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchPersonaRolUpdateResponse
  extends PartialType(PersonaRol)
  implements IPatchPersonaRolUpdateResponse
{
  constructor(objeto: Partial<PatchPersonaRolUpdateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchPersonaRolUpdateParam implements IPatchPersonaRolUpdateParam {
  @ApiProperty({
    description: `ID persona-rol. 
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
  constructor(objeto: Partial<PatchPersonaRolUpdateParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchPersonaRolToggleQuery implements IPatchPersonaRolToggleQuery {
  constructor(objeto: Partial<PatchPersonaRolToggleQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchPersonaRolToggleBody implements IPatchPersonaRolToggleBody {
  constructor(objeto: Partial<PatchPersonaRolToggleBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchPersonaRolToggleResponse
  extends PartialType(PersonaRol)
  implements IPatchPersonaRolToggleResponse
{
  constructor(objeto: Partial<PatchPersonaRolToggleResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchPersonaRolToggleParam implements IPatchPersonaRolToggleParam {
  @ApiProperty({
    description: `ID persona-rol. 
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
  constructor(objeto: Partial<PatchPersonaRolToggleParam>) {
    Object.assign(this, objeto);
  }
}
