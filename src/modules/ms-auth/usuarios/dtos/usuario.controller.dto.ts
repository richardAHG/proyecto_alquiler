import {
  IsBoolean,
  IsDateString,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Length,
  Matches,
  Min,
} from 'class-validator';
import {
  IDeleteUsuarioRemoveBody,
  IDeleteUsuarioRemoveParam,
  IDeleteUsuarioRemoveQuery,
  IDeleteUsuarioRemoveResponse,
  IGetUsuarioFindAllBody,
  IGetUsuarioFindAllParam,
  IGetUsuarioFindAllQuery,
  IGetUsuarioFindAllResponse,
  IGetUsuarioFindOneBody,
  IGetUsuarioFindOneParam,
  IGetUsuarioFindOneQuery,
  IGetUsuarioFindOneResponse,
  IGetUsuarioInfoBody,
  IGetUsuarioInfoParam,
  IGetUsuarioInfoQuery,
  IGetUsuarioInfoResponse,
  IPatchUsuarioToggleBody,
  IPatchUsuarioToggleParam,
  IPatchUsuarioToggleQuery,
  IPatchUsuarioToggleResponse,
  IPatchUsuarioUpdateBody,
  IPatchUsuarioUpdateParam,
  IPatchUsuarioUpdateQuery,
  IPatchUsuarioUpdateResponse,
  IPostUsuarioCambiarMiContrasenaBody,
  IPostUsuarioCambiarMiContrasenaParam,
  IPostUsuarioCambiarMiContrasenaQuery,
  IPostUsuarioCambiarMiContrasenaResponse,
  IPostUsuarioCambioContrasenaBody,
  IPostUsuarioCambioContrasenaParam,
  IPostUsuarioCambioContrasenaQuery,
  IPostUsuarioCambioContrasenaResponse,
  IPostUsuarioCreateBody,
  IPostUsuarioCreateParam,
  IPostUsuarioCreateQuery,
  IPostUsuarioCreateResponse,
  IPostUsuarioSigninBody,
  IPostUsuarioSigninParam,
  IPostUsuarioSigninQuery,
  IPostUsuarioSigninResponse,
  IPostUsuarioSignUpBody,
  IPostUsuarioSignUpParam,
  IPostUsuarioSignUpQuery,
  IPostUsuarioSignUpResponse,
} from '../interfaces';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { Usuario } from './usuario.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { Transform } from 'class-transformer';
import { GlobalRolEnum } from 'src/helper/enums/global_rol.enum';
import { formatEnum } from 'src/common/functions/response-default.function';

export class PostUsuarioCreateQuery implements IPostUsuarioCreateQuery {
  constructor(objeto: Partial<PostUsuarioCreateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioCreateBody implements IPostUsuarioCreateBody {
  @ApiProperty({
    description: `Usuario. 
  - Debe ser cadena`,
    example: 'prueba',
    required: true, // IsNotEmpty
    type: String,
  })
  @IsNotEmpty({ message: 'usuario es requerido' })
  @IsString({ message: 'usuario debe ser cadena' })
  usuario: string;
  @ApiProperty({
    description: `Contraseña. 
  - Debe ser cadena`,
    example: 'prueba',
    required: true, // IsNotEmpty
    type: String,
  })
  @IsNotEmpty({ message: 'password es requerido' })
  @IsString({ message: 'password debe ser cadena' })
  password: string;
  @ApiProperty({
    description: `Telefono. 
  - Debe ser cadena`,
    example: 'prueba',
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'telefono es opcional' })
  @IsString({ message: 'telefono debe ser cadena' })
  telefono?: string;

  @ApiProperty({
    description: `ID codigo pais - CODIGO_PAIS. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'p_codigo_pais_id es opcional' })
  @IsNumber({}, { message: 'p_codigo_pais_id debe ser numerico' })
  p_codigo_pais_id?: number;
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
  fk_persona_id: number;

  constructor(objeto: Partial<PostUsuarioCreateBody>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioCreateResponse
  extends PartialType(Usuario)
  implements IPostUsuarioCreateResponse
{
  id: number;
  constructor(objeto: Partial<PostUsuarioCreateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PostUsuarioCreateParam implements IPostUsuarioCreateParam {
  constructor(objeto: Partial<PostUsuarioCreateParam>) {
    Object.assign(this, objeto);
  }
}

export class GetUsuarioFindAllQuery
  extends PaginationDto
  implements IGetUsuarioFindAllQuery
{
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Usuario.getExpandFields().join(', ')}`,
    example: Usuario.getExpandFields()[0],
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'expand es opcional' })
  @IsString({ message: 'expand debe ser cadena' })
  expand?: string;
  expandRepo?: string[];

  @ApiProperty({
    description: `ID codigo pais - CODIGO_PAIS. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'p_codigo_pais_id es opcional' })
  @IsNumber({}, { message: 'p_codigo_pais_id debe ser numerico' })
  p_codigo_pais_id?: number;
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

  constructor(objeto: Partial<GetUsuarioFindAllQuery>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetUsuarioFindAllBody implements IGetUsuarioFindAllBody {
  constructor(objeto: Partial<GetUsuarioFindAllBody>) {
    Object.assign(this, objeto);
  }
}
export class GetUsuarioFindAllResponse
  extends PartialType(Usuario)
  implements IGetUsuarioFindAllResponse
{
  constructor(objeto: Partial<GetUsuarioFindAllResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetUsuarioFindAllParam implements IGetUsuarioFindAllParam {
  constructor(objeto: Partial<GetUsuarioFindAllParam>) {
    Object.assign(this, objeto);
  }
}

export class GetUsuarioFindOneQuery implements IGetUsuarioFindOneQuery {
  @ApiProperty({
    description: `Query Expand. 
  - Debe ser cadena
  - Opciones: ${Usuario.getExpandFields().join(', ')}`,
    example: Usuario.getExpandFields()[0],
    required: false, // IsOptional
    type: String,
  })
  @IsOptional({ message: 'expand es opcional' })
  @IsString({ message: 'expand debe ser cadena' })
  expand?: string;
  expandRepo?: string[];

  @ApiProperty({
    description: `ID codigo pais - CODIGO_PAIS. 
  - Debe ser numérico
  - Valor mínimo: 1
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'p_codigo_pais_id es opcional' })
  @IsNumber({}, { message: 'p_codigo_pais_id debe ser numerico' })
  p_codigo_pais_id?: number;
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
  constructor(objeto: Partial<GetUsuarioFindOneQuery>) {
    Object.assign(this, objeto);
  }
}
export class GetUsuarioFindOneBody implements IGetUsuarioFindOneBody {
  constructor(objeto: Partial<GetUsuarioFindOneBody>) {
    Object.assign(this, objeto);
  }
}
export class GetUsuarioFindOneResponse
  extends PartialType(Usuario)
  implements IGetUsuarioFindOneResponse
{
  constructor(objeto: Partial<GetUsuarioFindOneResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class GetUsuarioFindOneParam implements IGetUsuarioFindOneParam {
  @ApiProperty({
    description: `ID usuario. 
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
  constructor(objeto: Partial<GetUsuarioFindOneParam>) {
    Object.assign(this, objeto);
  }
}

export class DeleteUsuarioRemoveQuery implements IDeleteUsuarioRemoveQuery {
  constructor(objeto: Partial<DeleteUsuarioRemoveQuery>) {
    Object.assign(this, objeto);
  }
}
export class DeleteUsuarioRemoveBody implements IDeleteUsuarioRemoveBody {
  constructor(objeto: Partial<DeleteUsuarioRemoveBody>) {
    Object.assign(this, objeto);
  }
}
export class DeleteUsuarioRemoveResponse
  extends PartialType(Usuario)
  implements IDeleteUsuarioRemoveResponse
{
  constructor(objeto: Partial<DeleteUsuarioRemoveResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class DeleteUsuarioRemoveParam implements IDeleteUsuarioRemoveParam {
  @ApiProperty({
    description: `ID usuario. 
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
  constructor(objeto: Partial<DeleteUsuarioRemoveParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchUsuarioUpdateQuery implements IPatchUsuarioUpdateQuery {
  constructor(objeto: Partial<PatchUsuarioUpdateQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchUsuarioUpdateBody implements IPatchUsuarioUpdateBody {
  password?: string;
  @ApiProperty({
    description: `Telefono. 
  - Debe ser cadena`,
    example: 'prueba',
    required: false, // IsOptional
    type: String,
    minLength: 9,
    maxLength: 9,
  })
  @IsOptional({ message: 'telefono es opcional' })
  @IsString({ message: 'telefono debe ser cadena' })
  @Length(9, 9, { message: 'telefono debe ser de longitud (9-9)' })
  telefono?: string;
  @ApiProperty({
    description: `Nombre. 
  - Debe ser cadena`,
    example: 'prueba',
    required: false, // IsOptional
    type: String,
    minLength: 3,
    maxLength: 255,
  })
  @IsOptional({ message: 'nombre es opcional' })
  @IsString({ message: 'nombre debe ser cadena' })
  @Length(3, 255, { message: 'nombre debe ser de longitud (3-255)' })
  nombre?: string;
  @ApiProperty({
    description: `Correo. 
  - Debe ser cadena
  - Debe ser de tipo correo`,
    example: 'prueba@gmail.com',
    required: false, // IsOptional
    type: String,
    minLength: 6,
    maxLength: 255,
  })
  @IsOptional({ message: 'correo es opcional' })
  @IsEmail({}, { message: 'correo debe ser email' })
  @Length(6, 255, { message: 'correo debe ser de longitud (6-255)' })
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
  constructor(objeto: Partial<PatchUsuarioUpdateBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchUsuarioUpdateResponse
  extends PartialType(Usuario)
  implements IPatchUsuarioUpdateResponse
{
  constructor(objeto: Partial<PatchUsuarioUpdateResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchUsuarioUpdateParam implements IPatchUsuarioUpdateParam {
  @ApiProperty({
    description: `ID usuario. 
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
  constructor(objeto: Partial<PatchUsuarioUpdateParam>) {
    Object.assign(this, objeto);
  }
}

export class PatchUsuarioToggleQuery implements IPatchUsuarioToggleQuery {
  constructor(objeto: Partial<PatchUsuarioToggleQuery>) {
    Object.assign(this, objeto);
  }
}
export class PatchUsuarioToggleBody implements IPatchUsuarioToggleBody {
  constructor(objeto: Partial<PatchUsuarioToggleBody>) {
    Object.assign(this, objeto);
  }
}
export class PatchUsuarioToggleResponse
  extends PartialType(Usuario)
  implements IPatchUsuarioToggleResponse
{
  constructor(objeto: Partial<PatchUsuarioToggleResponse>) {
    super(objeto);
    Object.assign(this, objeto);
  }
}
export class PatchUsuarioToggleParam implements IPatchUsuarioToggleParam {
  @ApiProperty({
    description: `ID usuario. 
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
  constructor(objeto: Partial<PatchUsuarioToggleParam>) {
    Object.assign(this, objeto);
  }
}

export class PostUsuarioSigninQuery implements IPostUsuarioSigninQuery {
  constructor(objeto: Partial<PostUsuarioSigninQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioSigninBody implements IPostUsuarioSigninBody {
  @ApiProperty({
    description: `Usuario. 
    - Debe ser cadena`,
    example: 'prueba',
    required: true, // IsNotEmpty
    type: String,
  })
  @IsNotEmpty({ message: 'usuario es requerido' })
  @IsString({ message: 'usuario debe ser cadena' })
  usuario: string;
  @ApiProperty({
    description: `Contraseña. 
      - Debe ser cadena`,
    example: 'prueba',
    required: true, // IsNotEmpty
    type: String,
    minLength: 6,
    maxLength: 50,
  })
  @IsNotEmpty({ message: 'password es requerido' })
  @IsString({ message: 'password debe ser cadena' })
  password: string;
  @ApiProperty({
    description: `ID rol. 
  - Debe ser de GlobalRolEnum
  - Opciones: ${formatEnum(GlobalRolEnum)}`,
    example: GlobalRolEnum.ADMINISTRADOR,
    required: true, // IsNotEmpty
    type: Number,
  })
  @IsNotEmpty({ message: 'rolId es requerido' })
  @IsEnum(GlobalRolEnum, {
    message: `rolId debe ser de RolEnum. Opciones: ${formatEnum(GlobalRolEnum)}`,
  })
  rol_id: number;
  constructor(objeto: Partial<PostUsuarioSigninBody>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioSigninResponse implements IPostUsuarioSigninResponse {
  tk: string;
  constructor(objeto: Partial<PostUsuarioSigninResponse>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioSigninParam implements IPostUsuarioSigninParam {
  constructor(objeto: Partial<PostUsuarioSigninParam>) {
    Object.assign(this, objeto);
  }
}

export class PostUsuarioCambiarMiContrasenaQuery
  implements IPostUsuarioCambiarMiContrasenaQuery
{
  constructor(objeto: Partial<PostUsuarioCambiarMiContrasenaQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioCambiarMiContrasenaBody
  implements IPostUsuarioCambiarMiContrasenaBody
{
  @ApiProperty({
    description: `Contraseña. 
    - Debe ser cadena`,
    example: 'prueba',
    required: true, // IsNotEmpty
    type: String,
    minLength: 6,
    maxLength: 50,
  })
  @IsNotEmpty({ message: 'password es requerido' })
  @IsString({ message: 'password debe ser cadena' })
  password: string;
  constructor(objeto: Partial<PostUsuarioCambiarMiContrasenaBody>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioCambiarMiContrasenaResponse
  implements IPostUsuarioCambiarMiContrasenaResponse
{
  id: number;
  constructor(objeto: Partial<PostUsuarioCambiarMiContrasenaResponse>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioCambiarMiContrasenaParam
  implements IPostUsuarioCambiarMiContrasenaParam
{
  constructor(objeto: Partial<PostUsuarioCambiarMiContrasenaParam>) {
    Object.assign(this, objeto);
  }
}

export class PostUsuarioCambioContrasenaQuery
  implements IPostUsuarioCambioContrasenaQuery
{
  constructor(objeto: Partial<PostUsuarioCambioContrasenaQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioCambioContrasenaBody
  implements IPostUsuarioCambioContrasenaBody
{
  @ApiProperty({
    description: `Contraseña. 
    - Debe ser cadena`,
    example: 'prueba',
    required: true, // IsNotEmpty
    type: String,
    minLength: 6,
    maxLength: 50,
  })
  @IsNotEmpty({ message: 'password es requerido' })
  @IsString({ message: 'password debe ser cadena' })
  password: string;

  constructor(objeto: Partial<PostUsuarioCambioContrasenaBody>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioCambioContrasenaResponse
  implements IPostUsuarioCambioContrasenaResponse
{
  id: number;

  constructor(objeto: Partial<PostUsuarioCambioContrasenaResponse>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioCambioContrasenaParam
  implements IPostUsuarioCambioContrasenaParam
{
  @ApiProperty({
    description: `ID usuario. 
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

  constructor(objeto: Partial<PostUsuarioCambioContrasenaParam>) {
    Object.assign(this, objeto);
  }
}

export class GetUsuarioInfoQuery implements IGetUsuarioInfoQuery {
  constructor(objeto: Partial<GetUsuarioInfoQuery>) {
    Object.assign(this, objeto);
  }
}
export class GetUsuarioInfoBody implements IGetUsuarioInfoBody {
  constructor(objeto: Partial<GetUsuarioInfoBody>) {
    Object.assign(this, objeto);
  }
}
export class GetUsuarioInfoResponse implements IGetUsuarioInfoResponse {
  nombre_completo: string;
  usuario_id: number;

  constructor(objeto: Partial<GetUsuarioInfoResponse>) {
    Object.assign(this, objeto);
  }
}
export class GetUsuarioInfoParam implements IGetUsuarioInfoParam {
  constructor(objeto: Partial<GetUsuarioInfoParam>) {
    Object.assign(this, objeto);
  }
}

export class PostUsuarioSignUpQuery implements IPostUsuarioSignUpQuery {
  constructor(objeto: Partial<PostUsuarioSignUpQuery>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioSignUpBody implements IPostUsuarioSignUpBody {
  @ApiProperty({
    description: `Usuario. 
    - Debe ser cadena`,
    example: 'prueba',
    required: true, // IsNotEmpty
    type: String,
  })
  @IsNotEmpty({ message: 'usuario es requerido' })
  @IsString({ message: 'usuario debe ser cadena' })
  usuario: string;
  @ApiProperty({
    description: `Contraseña. 
      - Debe ser cadena`,
    example: 'prueba',
    required: true, // IsNotEmpty
    type: String,
    minLength: 6,
    maxLength: 50,
  })
  @IsNotEmpty({ message: 'password es requerido' })
  @IsString({ message: 'password debe ser cadena' })
  password: string;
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
  constructor(objeto: Partial<PostUsuarioSignUpBody>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioSignUpResponse implements IPostUsuarioSignUpResponse {
  id: number;
  constructor(objeto: Partial<PostUsuarioSignUpResponse>) {
    Object.assign(this, objeto);
  }
}
export class PostUsuarioSignUpParam implements IPostUsuarioSignUpParam {
  constructor(objeto: Partial<PostUsuarioSignUpParam>) {
    Object.assign(this, objeto);
  }
}
