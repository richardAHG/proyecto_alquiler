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
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import {
  ControllerEquipoDocs,
  GetEquipoFindAll_EquipoDocs,
  PostEquipoCreate_EquipoDocs,
} from './docs';
import { EquiposService } from './services/equipos.service';
import {
  DeleteEquipoRemoveParam,
  DeleteEquipoRemoveResponse,
  Equipo,
  GetEquipoFindAllQuery,
  GetEquipoFindAllResponse,
  GetEquipoFindOneParam,
  GetEquipoFindOneQuery,
  GetEquipoFindOneResponse,
  PatchEquipoToggleParam,
  PatchEquipoToggleResponse,
  PatchEquipoUpdateBody,
  PatchEquipoUpdateParam,
  PatchEquipoUpdateResponse,
  PostEquipoCreateBody,
  PostEquipoCreateResponse,
} from './dtos';
import { IResponseDefault } from 'src/common/functions/response-default.function';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { ApiEndpointDoc } from 'src/common/decorators/api-docs.decorator';
import { ExpandPipe } from 'src/common/pipes/expand-columns.pipe';
import {
  DeleteEquipoRemove_EquipoDocs,
  GetEquipoFindOne_EquipoDocs,
  PatchEquipoToggle_EquipoDocs,
  PatchEquipoUpdate_EquipoDocs,
} from './docs/equipo.endpoints.docs';
import { FileInterceptor } from '@nestjs/platform-express';
import { GlobalRolEnum } from 'src/helper/enums/global_rol.enum';
import { HelperService } from 'src/helper/services/helper.service';

@ControllerEquipoDocs()
export class EquiposController {
  constructor(private readonly _service: EquiposService) {}

  // @Patch(':id/toggle')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchEquipoToggle_EquipoDocs)
  // PatchEquipoToggle(
  //   @Param() paramDto: PatchEquipoToggleParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchEquipoToggleResponse>> {
  //   return this._service.toggle(user, paramDto.id);
  // }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(PatchEquipoUpdate_EquipoDocs)
  @UseInterceptors(FileInterceptor('file_file'))
  PatchEquipoUpdate(
    @Param() paramDto: PatchEquipoUpdateParam,
    @Body() updateDto: PatchEquipoUpdateBody,
    @GetUser() user: IUserJWT,
    @UploadedFile()
    file?: Express.Multer.File,
  ): Promise<IResponseDefault<PatchEquipoUpdateResponse>> {
    const roles = [GlobalRolEnum.ADMINISTRADOR];
    HelperService.validateEndpoint(roles, user);
    updateDto.file_file = file || null;
    return this._service.update(updateDto, paramDto.id, user);
  }

  // @Delete(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(DeleteEquipoRemove_EquipoDocs)
  // DeleteEquipoRemove(
  //   @Param() paramDto: DeleteEquipoRemoveParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<DeleteEquipoRemoveResponse>> {
  //   return this._service.remove(paramDto.id, user);
  // }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(GetEquipoFindOne_EquipoDocs)
  GetEquipoFindOne(
    @Param() paramDto: GetEquipoFindOneParam,
    @Query() extraFieldDto: GetEquipoFindOneQuery,
    @GetUser() user: IUserJWT,
    @Query('expand', ExpandPipe.create(Equipo.getExpandFields()))
    expand?: string[],
  ): Promise<IResponseDefault<GetEquipoFindOneResponse>> {
    extraFieldDto.expandRepo = expand;
    return this._service.findOne(paramDto.id, user, extraFieldDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(GetEquipoFindAll_EquipoDocs)
  GetEquipoFindAll(
    @Query() extraFieldDto: GetEquipoFindAllQuery,
    @GetUser() user: IUserJWT,
    @Query('expand', ExpandPipe.create(Equipo.getExpandFields()))
    expand?: string[],
  ): Promise<IResponseDefault<GetEquipoFindAllResponse[]>> {
    extraFieldDto.expandRepo = expand;
    return this._service.findAll(user, extraFieldDto);
  }

  @Post()
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(PostEquipoCreate_EquipoDocs)
  @UseInterceptors(FileInterceptor('file_file'))
  PostEquipoCreate(
    @Body() createDto: PostEquipoCreateBody,
    @GetUser() user: IUserJWT,
    @UploadedFile()
    file?: Express.Multer.File,
  ): Promise<IResponseDefault<PostEquipoCreateResponse>> {
    const roles = [GlobalRolEnum.ADMINISTRADOR];
    HelperService.validateEndpoint(roles, user);
    createDto.file_file = file || null;
    return this._service.create(createDto, user);
  }
}
