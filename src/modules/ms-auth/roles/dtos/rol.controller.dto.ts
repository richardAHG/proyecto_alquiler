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
  IDeleteRolRemoveBody,
  IDeleteRolRemoveParam,
  IDeleteRolRemoveQuery,
  IDeleteRolRemoveResponse,
  IGetRolFindAllBody,
  IGetRolFindAllParam,
  IGetRolFindAllQuery,
  IGetRolFindAllResponse,
  IGetRolFindOneBody,
  IGetRolFindOneParam,
  IGetRolFindOneQuery,
  IGetRolFindOneResponse,
  IPatchRolToggleBody,
  IPatchRolToggleParam,
  IPatchRolToggleQuery,
  IPatchRolToggleResponse,
  IPatchRolUpdateBody,
  IPatchRolUpdateParam,
  IPatchRolUpdateQuery,
  IPatchRolUpdateResponse,
  IPostRolCreateBody,
  IPostRolCreateParam,
  IPostRolCreateQuery,
  IPostRolCreateResponse,
} from '../interfaces';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { Rol } from './rol.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { Transform } from 'class-transformer';

export class PostRolCreateQuery implements IPostRolCreateQuery {
  constructor(objeto: Partial<PostRolCreateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostRolCreateBody implements IPostRolCreateBody {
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

  constructor(objeto: Partial<PostRolCreateBody>) {
    Object.assign(this, objeto);
  }
}
export class PostRolCreateResponse
  extends PartialType(Rol)
  implements IPostRolCreateResponse
{
  id: number;
  constructor(objeto: Partial<PostRolCreateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PostRolCreateParam implements IPostRolCreateParam {
  constructor(objeto: Partial<PostRolCreateParam>) {
    Object.assign(this, objeto);
  }
}

export class GetRolFindAllQuery
  extends PaginationDto
  implements IGetRolFindAllQuery
{
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Rol.getExpandFields().join(', ')}`,
    example: Rol.getExpandFields()[0],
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

  constructor(objeto: Partial<GetRolFindAllQuery>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetRolFindAllBody implements IGetRolFindAllBody {
  constructor(objeto: Partial<GetRolFindAllBody>) {
    Object.assign(this, objeto);
  }
}
export class GetRolFindAllResponse
  extends PartialType(Rol)
  implements IGetRolFindAllResponse
{
  constructor(objeto: Partial<GetRolFindAllResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetRolFindAllParam implements IGetRolFindAllParam {
  constructor(objeto: Partial<GetRolFindAllParam>) {
    Object.assign(this, objeto);
  }
}

export class GetRolFindOneQuery implements IGetRolFindOneQuery {
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Rol.getExpandFields().join(', ')}`,
    example: Rol.getExpandFields()[0],
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'expand es opcional' })
  @IsString({ message: 'expand debe ser cadena' })
  expand?: string;
  expandRepo?: string[];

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
  constructor(objeto: Partial<GetRolFindOneQuery>) {
    Object.assign(this, objeto);
  }
}
export class GetRolFindOneBody implements IGetRolFindOneBody {
  constructor(objeto: Partial<GetRolFindOneBody>) {
    Object.assign(this, objeto);
  }
}
export class GetRolFindOneResponse
  extends PartialType(Rol)
  implements IGetRolFindOneResponse
{
  constructor(objeto: Partial<GetRolFindOneResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetRolFindOneParam implements IGetRolFindOneParam {
  @ApiProperty({
    description: `ID rol. 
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
  constructor(objeto: Partial<GetRolFindOneParam>) {
    Object.assign(this, objeto);
  }
}

export class DeleteRolRemoveQuery implements IDeleteRolRemoveQuery {
  constructor(objeto: Partial<DeleteRolRemoveQuery>) {
    Object.assign(this, objeto);
  }
}
export class DeleteRolRemoveBody implements IDeleteRolRemoveBody {
  constructor(objeto: Partial<DeleteRolRemoveBody>) {
    Object.assign(this, objeto);
  }
}
export class DeleteRolRemoveResponse
  extends PartialType(Rol)
  implements IDeleteRolRemoveResponse
{
  constructor(objeto: Partial<DeleteRolRemoveResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class DeleteRolRemoveParam implements IDeleteRolRemoveParam {
  @ApiProperty({
    description: `ID rol. 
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
  constructor(objeto: Partial<DeleteRolRemoveParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchRolUpdateQuery implements IPatchRolUpdateQuery {
  constructor(objeto: Partial<PatchRolUpdateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchRolUpdateBody
  extends PartialType(PostRolCreateBody)
  implements IPatchRolUpdateBody
{
  constructor(objeto: Partial<PatchRolUpdateBody>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchRolUpdateResponse
  extends PartialType(Rol)
  implements IPatchRolUpdateResponse
{
  constructor(objeto: Partial<PatchRolUpdateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchRolUpdateParam implements IPatchRolUpdateParam {
  @ApiProperty({
    description: `ID rol. 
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
  constructor(objeto: Partial<PatchRolUpdateParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchRolToggleQuery implements IPatchRolToggleQuery {
  constructor(objeto: Partial<PatchRolToggleQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchRolToggleBody implements IPatchRolToggleBody {
  constructor(objeto: Partial<PatchRolToggleBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchRolToggleResponse
  extends PartialType(Rol)
  implements IPatchRolToggleResponse
{
  constructor(objeto: Partial<PatchRolToggleResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchRolToggleParam implements IPatchRolToggleParam {
  @ApiProperty({
    description: `ID rol. 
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
  constructor(objeto: Partial<PatchRolToggleParam>) {
    Object.assign(this, objeto);
  }
}
