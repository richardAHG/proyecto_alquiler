import {
  Body,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ControllerUsuarioDocs,
  DeleteUsuarioRemove_UsuarioDocs,
  GetUsuarioFindAll_UsuarioDocs,
  GetUsuarioFindOne_UsuarioDocs,
  GetUsuarioInfo_UsuarioDocs,
  PatchUsuarioCambiarMiContrasena_UsuarioDocs,
  PatchUsuarioToggle_UsuarioDocs,
  PatchUsuarioUpdateUser_UsuarioDocs,
  PostUsuarioCreate_UsuarioDocs,
  PostUsuarioSignin_UsuarioDocs,
  PostUsuarioSignUp_UsuarioDocs,
} from './docs';
import {
  DeleteUsuarioRemoveParam,
  DeleteUsuarioRemoveResponse,
  Usuario,
  GetUsuarioFindAllQuery,
  GetUsuarioFindAllResponse,
  GetUsuarioFindOneParam,
  GetUsuarioFindOneQuery,
  GetUsuarioFindOneResponse,
  PatchUsuarioToggleParam,
  PatchUsuarioToggleResponse,
  PatchUsuarioUpdateBody,
  PatchUsuarioUpdateParam,
  PatchUsuarioUpdateResponse,
  PostUsuarioCreateBody,
  PostUsuarioCreateResponse,
  PostUsuarioSigninBody,
  PostUsuarioSigninResponse,
  PostUsuarioCambiarMiContrasenaBody,
  PostUsuarioCambiarMiContrasenaResponse,
  PostUsuarioCambioContrasenaParam,
  PostUsuarioCambioContrasenaBody,
  PostUsuarioCambioContrasenaResponse,
  GetUsuarioInfoResponse,
  PostUsuarioSignUpBody,
  PostUsuarioSignUpResponse,
} from './dtos';
import { IResponseDefault } from 'src/common/functions/response-default.function';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { ApiEndpointDoc } from 'src/common/decorators/api-docs.decorator';
import { ExpandPipe } from 'src/common/pipes/expand-columns.pipe';
import { UsuariosService } from './services/usuarios.service';
import { Public } from 'src/common/decorators/public.decorator';
import { GlobalRolEnum } from 'src/helper/enums/global_rol.enum';
import { HelperService } from 'src/helper/services/helper.service';

@ControllerUsuarioDocs()
export class UsuariosController {
  constructor(private readonly _service: UsuariosService) {}
  @Post('singup')
  @HttpCode(HttpStatus.OK)
  @Public()
  @ApiEndpointDoc(PostUsuarioSignUp_UsuarioDocs)
  PostUsuarioSignUp(
    @Body() customDto: PostUsuarioSignUpBody,
  ): Promise<IResponseDefault<PostUsuarioSignUpResponse>> {
    return this._service.signup(customDto);
  }

  @Post('signin')
  @HttpCode(HttpStatus.OK)
  @Public()
  @ApiEndpointDoc(PostUsuarioSignin_UsuarioDocs)
  PostUsuarioSignin(
    @Body() customDto: PostUsuarioSigninBody,
  ): Promise<IResponseDefault<string>> {
    return this._service.signin(customDto);
  }

  @Post('cambiar-mi-contrasena')
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(PatchUsuarioCambiarMiContrasena_UsuarioDocs)
  PostUsuarioCambiarMiContrasena(
    @Body() customDto: PostUsuarioCambiarMiContrasenaBody,
    @GetUser() user: IUserJWT,
  ): Promise<IResponseDefault<PostUsuarioCambiarMiContrasenaResponse>> {
    return this._service.cambiarmicontrasena(user, customDto);
  }

  // @Post(':id/cambio-contrasena')
  // @HttpCode(HttpStatus.OK)
  // PostUsuarioCambioContrasena(
  //   @Param() paramDto: PostUsuarioCambioContrasenaParam,
  //   @Body() customDto: PostUsuarioCambioContrasenaBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PostUsuarioCambioContrasenaResponse>> {
  //   const roles = [GlobalRolEnum.ADMINISTRADOR];
  //   HelperService.validateEndpoint(roles, user);
  //   return this._service.cambiocontrasena(paramDto.id, customDto);
  // }

  @Get('info')
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(GetUsuarioInfo_UsuarioDocs)
  GetUsuarioInfo(
    @GetUser() user: IUserJWT,
  ): Promise<IResponseDefault<GetUsuarioInfoResponse>> {
    return this._service.info(user);
  }

  // @Patch(':id/toggle')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchUsuarioToggle_UsuarioDocs)
  // PatchUsuarioToggle(
  //   @Param() paramDto: PatchUsuarioToggleParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchUsuarioToggleResponse>> {
  //   return this._service.toggle(user, paramDto.id);
  // }

  @Patch('update-user')
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(PatchUsuarioUpdateUser_UsuarioDocs)
  PatchUsuarioUpdateUser(
    @Body() updateDto: PatchUsuarioUpdateBody,
    @GetUser() user: IUserJWT,
  ): Promise<IResponseDefault<boolean>> {
    return this._service.updateUser(updateDto, user.id, user);
  }

  // @Delete(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(DeleteUsuarioRemove_UsuarioDocs)
  // DeleteUsuarioRemove(
  //   @Param() paramDto: DeleteUsuarioRemoveParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<DeleteUsuarioRemoveResponse>> {
  //   return this._service.remove(paramDto.id, user);
  // }

  // @Get(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(GetUsuarioFindOne_UsuarioDocs)
  // GetUsuarioFindOne(
  //   @Param() paramDto: GetUsuarioFindOneParam,
  //   @Query() extraFieldDto: GetUsuarioFindOneQuery,
  //   @GetUser() user: IUserJWT,
  //   @Query('expand', ExpandPipe.create(Usuario.getExpandFields()))
  //   expand?: string[],
  // ): Promise<IResponseDefault<GetUsuarioFindOneResponse>> {
  //   extraFieldDto.expandRepo = expand;
  //   return this._service.findOne(paramDto.id, user, extraFieldDto);
  // }

  // @Get()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(GetUsuarioFindAll_UsuarioDocs)
  // GetUsuarioFindAll(
  //   @Query() extraFieldDto: GetUsuarioFindAllQuery,
  //   @GetUser() user: IUserJWT,
  //   @Query('expand', ExpandPipe.create(Usuario.getExpandFields()))
  //   expand?: string[],
  // ): Promise<IResponseDefault<GetUsuarioFindAllResponse[]>> {
  //   extraFieldDto.expandRepo = expand;
  //   return this._service.findAll(user, extraFieldDto);
  // }

  // @Post()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PostUsuarioCreate_UsuarioDocs)
  // PostUsuarioCreate(
  //   @Body() createDto: PostUsuarioCreateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PostUsuarioCreateResponse>> {
  //   return this._service.create(createDto, user);
  // }
}
