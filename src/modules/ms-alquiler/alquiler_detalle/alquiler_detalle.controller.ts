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
  ControllerAlquilerDetalleDocs,
  DeleteAlquilerDetalleRemove_AlquilerDetalleDocs,
  GetAlquilerDetalleFindAll_AlquilerDetalleDocs,
  GetAlquilerDetalleFindOne_AlquilerDetalleDocs,
  PatchAlquilerDetalleToggle_AlquilerDetalleDocs,
  PatchAlquilerDetalleUpdate_AlquilerDetalleDocs,
  PostAlquilerDetalleCreate_AlquilerDetalleDocs,
} from './docs';
import { IResponseDefault } from 'src/common/functions/response-default.function';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import {
  AlquilerDetalle,
  DeleteAlquilerDetalleRemoveParam,
  DeleteAlquilerDetalleRemoveResponse,
  GetAlquilerDetalleFindAllQuery,
  GetAlquilerDetalleFindAllResponse,
  GetAlquilerDetalleFindOneParam,
  GetAlquilerDetalleFindOneQuery,
  GetAlquilerDetalleFindOneResponse,
  PatchAlquilerDetalleToggleParam,
  PatchAlquilerDetalleToggleResponse,
  PatchAlquilerDetalleUpdateBody,
  PatchAlquilerDetalleUpdateParam,
  PatchAlquilerDetalleUpdateResponse,
  PostAlquilerDetalleCreateBody,
  PostAlquilerDetalleCreateResponse,
} from './dtos';
import { ApiEndpointDoc } from 'src/common/decorators/api-docs.decorator';
import { ExpandPipe } from 'src/common/pipes/expand-columns.pipe';
import { AlquilerDetalleService } from './services/alquiler_detalle.service';
@ControllerAlquilerDetalleDocs()
export class AlquilerDetalleController {
  constructor(private readonly _service: AlquilerDetalleService) {}
  // @Patch(':id/toggle')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchAlquilerDetalleToggle_AlquilerDetalleDocs)
  // PatchAlquilerDetalleToggle(
  //   @Param() paramDto: PatchAlquilerDetalleToggleParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchAlquilerDetalleToggleResponse>> {
  //   return this._service.toggle(user, paramDto.id);
  // }

  // @Patch(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchAlquilerDetalleUpdate_AlquilerDetalleDocs)
  // PatchAlquilerDetalleUpdate(
  //   @Param() paramDto: PatchAlquilerDetalleUpdateParam,
  //   @Body() updateDto: PatchAlquilerDetalleUpdateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchAlquilerDetalleUpdateResponse>> {
  //   return this._service.update(updateDto, paramDto.id, user);
  // }

  // @Delete(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(DeleteAlquilerDetalleRemove_AlquilerDetalleDocs)
  // DeleteAlquilerDetalleRemove(
  //   @Param() paramDto: DeleteAlquilerDetalleRemoveParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<DeleteAlquilerDetalleRemoveResponse>> {
  //   return this._service.remove(paramDto.id, user);
  // }

  // @Get(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(GetAlquilerDetalleFindOne_AlquilerDetalleDocs)
  // GetAlquilerDetalleFindOne(
  //   @Param() paramDto: GetAlquilerDetalleFindOneParam,
  //   @Query() extraFieldDto: GetAlquilerDetalleFindOneQuery,
  //   @GetUser() user: IUserJWT,
  //   @Query('expand', ExpandPipe.create(AlquilerDetalle.getExpandFields()))
  //   expand?: string[],
  // ): Promise<IResponseDefault<GetAlquilerDetalleFindOneResponse>> {
  //   extraFieldDto.expandRepo = expand;
  //   return this._service.findOne(paramDto.id, user, extraFieldDto);
  // }

  // @Get()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(GetAlquilerDetalleFindAll_AlquilerDetalleDocs)
  // GetAlquilerDetalleFindAll(
  //   @Query() extraFieldDto: GetAlquilerDetalleFindAllQuery,
  //   @GetUser() user: IUserJWT,
  //   @Query('expand', ExpandPipe.create(AlquilerDetalle.getExpandFields()))
  //   expand?: string[],
  // ): Promise<IResponseDefault<GetAlquilerDetalleFindAllResponse[]>> {
  //   extraFieldDto.expandRepo = expand;
  //   return this._service.findAll(user, extraFieldDto);
  // }
  

  // @Post()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PostAlquilerDetalleCreate_AlquilerDetalleDocs)
  // PostAlquilerDetalleCreate(
  //   @Body() createDto: PostAlquilerDetalleCreateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PostAlquilerDetalleCreateResponse>> {
  //   return this._service.create(createDto, user);
  // }
}
