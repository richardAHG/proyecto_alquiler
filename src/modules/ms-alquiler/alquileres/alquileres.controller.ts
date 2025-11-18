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
  ControllerAlquilerDocs,
  DeleteAlquilerRemove_AlquilerDocs,
  GetAlquilerFindAll_AlquilerDocs,
  GetAlquilerFindOne_AlquilerDocs,
  PatchAlquilerDevolver_AlquilerDocs,
  PatchAlquilerToggle_AlquilerDocs,
  PatchAlquilerUpdate_AlquilerDocs,
  PostAlquilerAlquilar_AlquilerDocs,
  PostAlquilerCreate_AlquilerDocs,
} from './docs';
import { IResponseDefault } from 'src/common/functions/response-default.function';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import {
  Alquiler,
  DeleteAlquilerRemoveParam,
  DeleteAlquilerRemoveResponse,
  GetAlquilerFindAllQuery,
  GetAlquilerFindAllResponse,
  GetAlquilerFindOneParam,
  GetAlquilerFindOneQuery,
  GetAlquilerFindOneResponse,
  PatchAlquilerDevolverBody,
  PatchAlquilerDevolverResponse,
  PatchAlquilerToggleParam,
  PatchAlquilerToggleResponse,
  PatchAlquilerUpdateBody,
  PatchAlquilerUpdateParam,
  PatchAlquilerUpdateResponse,
  PostAlquilerAlquilarBody,
  PostAlquilerAlquilarResponse,
  PostAlquilerCreateBody,
  PostAlquilerCreateResponse,
} from './dtos';
import { ApiEndpointDoc } from 'src/common/decorators/api-docs.decorator';
import { ExpandPipe } from 'src/common/pipes/expand-columns.pipe';
import { AlquileresService } from './services/alquileres.service';
import { GlobalRolEnum } from 'src/helper/enums/global_rol.enum';
import { HelperService } from 'src/helper/services/helper.service';
@ControllerAlquilerDocs()
export class AlquileresController {
  constructor(private readonly _service: AlquileresService) {}

  @Patch('devolver')
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(PatchAlquilerDevolver_AlquilerDocs)
  PatchAlquilerDevolver(
    @Body() createDto: PatchAlquilerDevolverBody,
    @GetUser() user: IUserJWT,
  ): Promise<IResponseDefault<PatchAlquilerDevolverResponse>> {
    return this._service.devolver(createDto, user);
  }

  @Post('alquilar')
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(PostAlquilerAlquilar_AlquilerDocs)
  PostAlquilerAlquilar(
    @Body() createDto: PostAlquilerAlquilarBody,
    @GetUser() user: IUserJWT,
  ): Promise<IResponseDefault<PostAlquilerAlquilarResponse>> {
    return this._service.alquilar(createDto, user);
  }

  // @Patch(':id/toggle')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchAlquilerToggle_AlquilerDocs)
  // PatchAlquilerToggle(
  //   @Param() paramDto: PatchAlquilerToggleParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchAlquilerToggleResponse>> {
  //   return this._service.toggle(user, paramDto.id);
  // }

  // @Patch(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchAlquilerUpdate_AlquilerDocs)
  // PatchAlquilerUpdate(
  //   @Param() paramDto: PatchAlquilerUpdateParam,
  //   @Body() updateDto: PatchAlquilerUpdateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchAlquilerUpdateResponse>> {
  //   return this._service.update(updateDto, paramDto.id, user);
  // }

  // @Delete(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(DeleteAlquilerRemove_AlquilerDocs)
  // DeleteAlquilerRemove(
  //   @Param() paramDto: DeleteAlquilerRemoveParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<DeleteAlquilerRemoveResponse>> {
  //   return this._service.remove(paramDto.id, user);
  // }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(GetAlquilerFindOne_AlquilerDocs)
  GetAlquilerFindOne(
    @Param() paramDto: GetAlquilerFindOneParam,
    @Query() extraFieldDto: GetAlquilerFindOneQuery,
    @GetUser() user: IUserJWT,
    @Query('expand', ExpandPipe.create(Alquiler.getExpandFields()))
    expand?: string[],
  ): Promise<IResponseDefault<GetAlquilerFindOneResponse>> {
    extraFieldDto.expandRepo = expand;
    return this._service.findOne(paramDto.id, user, extraFieldDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(GetAlquilerFindAll_AlquilerDocs)
  GetAlquilerFindAll(
    @Query() extraFieldDto: GetAlquilerFindAllQuery,
    @GetUser() user: IUserJWT,
    @Query('expand', ExpandPipe.create(Alquiler.getExpandFields()))
    expand?: string[],
  ): Promise<IResponseDefault<GetAlquilerFindAllResponse[]>> {
    extraFieldDto.expandRepo = expand;
    return this._service.findAll(user, extraFieldDto);
  }

  // @Post()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PostAlquilerCreate_AlquilerDocs)
  // PostAlquilerCreate(
  //   @Body() createDto: PostAlquilerCreateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PostAlquilerCreateResponse>> {
  //   return this._service.create(createDto, user);
  // }
}
