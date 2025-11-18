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
  ControllerMantenimientoDocs,
  DeleteMantenimientoRemove_MantenimientoDocs,
  GetMantenimientoFindAll_MantenimientoDocs,
  GetMantenimientoFindOne_MantenimientoDocs,
  PatchMantenimientoResolver_MantenimientoDocs,
  PatchMantenimientoToggle_MantenimientoDocs,
  PatchMantenimientoUpdate_MantenimientoDocs,
  PostMantenimientoCreate_MantenimientoDocs,
} from './docs';
import { IResponseDefault } from 'src/common/functions/response-default.function';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import {
  Mantenimiento,
  DeleteMantenimientoRemoveParam,
  DeleteMantenimientoRemoveResponse,
  GetMantenimientoFindAllQuery,
  GetMantenimientoFindAllResponse,
  GetMantenimientoFindOneParam,
  GetMantenimientoFindOneQuery,
  GetMantenimientoFindOneResponse,
  PatchMantenimientoToggleParam,
  PatchMantenimientoToggleResponse,
  PatchMantenimientoUpdateBody,
  PatchMantenimientoUpdateParam,
  PatchMantenimientoUpdateResponse,
  PostMantenimientoCreateBody,
  PostMantenimientoCreateResponse,
  PatchMantenimientoChangeStateParam,
  PatchMantenimientoChangeStateResponse,
  PatchMantenimientoChangeStateBody,
} from './dtos';
import { ApiEndpointDoc } from 'src/common/decorators/api-docs.decorator';
import { ExpandPipe } from 'src/common/pipes/expand-columns.pipe';
import { MantenimientosService } from './services/mantenimientos.service';
import { GlobalRolEnum } from 'src/helper/enums/global_rol.enum';
import { HelperService } from 'src/helper/services/helper.service';
@ControllerMantenimientoDocs()
export class MantenimientosController {
  constructor(private readonly _service: MantenimientosService) {}
  @Patch(':id/resolver')
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(PatchMantenimientoResolver_MantenimientoDocs)
  PatchMantenimientoResolver(
    @Param() paramDto: PatchMantenimientoChangeStateParam,
    // @Body() updateDto: PatchMantenimientoChangeStateBody,
    @GetUser() user: IUserJWT,
  ): Promise<IResponseDefault<PatchMantenimientoChangeStateResponse>> {
    const roles = [GlobalRolEnum.ADMINISTRADOR];
    HelperService.validateEndpoint(roles, user);
    return this._service.resolver(paramDto.id, user);
  }

  // @Patch(':id/toggle')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchMantenimientoToggle_MantenimientoDocs)
  // PatchMantenimientoToggle(
  //   @Param() paramDto: PatchMantenimientoToggleParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchMantenimientoToggleResponse>> {
  //   return this._service.toggle(user, paramDto.id);
  // }

  // @Patch(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchMantenimientoUpdate_MantenimientoDocs)
  // PatchMantenimientoUpdate(
  //   @Param() paramDto: PatchMantenimientoUpdateParam,
  //   @Body() updateDto: PatchMantenimientoUpdateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchMantenimientoUpdateResponse>> {
  //   return this._service.update(updateDto, paramDto.id, user);
  // }

  // @Delete(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(DeleteMantenimientoRemove_MantenimientoDocs)
  // DeleteMantenimientoRemove(
  //   @Param() paramDto: DeleteMantenimientoRemoveParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<DeleteMantenimientoRemoveResponse>> {
  //   return this._service.remove(paramDto.id, user);
  // }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(GetMantenimientoFindOne_MantenimientoDocs)
  GetMantenimientoFindOne(
    @Param() paramDto: GetMantenimientoFindOneParam,
    @Query() extraFieldDto: GetMantenimientoFindOneQuery,
    @GetUser() user: IUserJWT,
    @Query('expand', ExpandPipe.create(Mantenimiento.getExpandFields()))
    expand?: string[],
  ): Promise<IResponseDefault<GetMantenimientoFindOneResponse>> {
    const roles = [GlobalRolEnum.ADMINISTRADOR];
    HelperService.validateEndpoint(roles, user);
    extraFieldDto.expandRepo = expand;
    return this._service.findOne(paramDto.id, user, extraFieldDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(GetMantenimientoFindAll_MantenimientoDocs)
  GetMantenimientoFindAll(
    @Query() extraFieldDto: GetMantenimientoFindAllQuery,
    @GetUser() user: IUserJWT,
    @Query('expand', ExpandPipe.create(Mantenimiento.getExpandFields()))
    expand?: string[],
  ): Promise<IResponseDefault<GetMantenimientoFindAllResponse[]>> {
    const roles = [GlobalRolEnum.ADMINISTRADOR];
    HelperService.validateEndpoint(roles, user);
    extraFieldDto.expandRepo = expand;
    return this._service.findAll(user, extraFieldDto);
  }

  // @Post()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PostMantenimientoCreate_MantenimientoDocs)
  // PostMantenimientoCreate(
  //   @Body() createDto: PostMantenimientoCreateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PostMantenimientoCreateResponse>> {
  //   return this._service.create(createDto, user);
  // }
}
