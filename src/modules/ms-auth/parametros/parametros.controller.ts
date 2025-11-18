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
  ControllerParametroDocs,
  GetParametroFindAll_ParametroDocs,
  PostParametroCreate_ParametroDocs,
} from './docs';
import {
  DeleteParametroRemoveParam,
  DeleteParametroRemoveResponse,
  Parametro,
  GetParametroFindAllQuery,
  GetParametroFindAllResponse,
  GetParametroFindOneParam,
  GetParametroFindOneQuery,
  GetParametroFindOneResponse,
  PatchParametroToggleParam,
  PatchParametroToggleResponse,
  PatchParametroUpdateBody,
  PatchParametroUpdateParam,
  PatchParametroUpdateResponse,
  PostParametroCreateBody,
  PostParametroCreateResponse,
} from './dtos';
import { IResponseDefault } from 'src/common/functions/response-default.function';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { ApiEndpointDoc } from 'src/common/decorators/api-docs.decorator';
import { ExpandPipe } from 'src/common/pipes/expand-columns.pipe';
import {
  DeleteParametroRemove_ParametroDocs,
  GetParametroFindOne_ParametroDocs,
  PatchParametroToggle_ParametroDocs,
  PatchParametroUpdate_ParametroDocs,
} from './docs/parametro.endpoints.docs';
import { ParametrosService } from './services/parametros.service';

@ControllerParametroDocs()
export class ParametrosController {
  constructor(private readonly _service: ParametrosService) {}

  // @Patch(':id/toggle')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchParametroToggle_ParametroDocs)
  // PatchParametroToggle(
  //   @Param() paramDto: PatchParametroToggleParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchParametroToggleResponse>> {
  //   return this._service.toggle(user, paramDto.id);
  // }

  // @Patch(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchParametroUpdate_ParametroDocs)
  // PatchParametroUpdate(
  //   @Param() paramDto: PatchParametroUpdateParam,
  //   @Body() updateDto: PatchParametroUpdateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchParametroUpdateResponse>> {
  //   return this._service.update(updateDto, paramDto.id, user);
  // }

  // @Delete(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(DeleteParametroRemove_ParametroDocs)
  // DeleteParametroRemove(
  //   @Param() paramDto: DeleteParametroRemoveParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<DeleteParametroRemoveResponse>> {
  //   return this._service.remove(paramDto.id, user);
  // }

  // @Get(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(GetParametroFindOne_ParametroDocs)
  // GetParametroFindOne(
  //   @Param() paramDto: GetParametroFindOneParam,
  //   @Query() extraFieldDto: GetParametroFindOneQuery,
  //   @GetUser() user: IUserJWT,
  //   @Query('expand', ExpandPipe.create(Parametro.getExpandFields()))
  //   expand?: string[],
  // ): Promise<IResponseDefault<GetParametroFindOneResponse>> {
  //   extraFieldDto.expandRepo = expand;
  //   return this._service.findOne(paramDto.id, user, extraFieldDto);
  // }

  // @Get()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(GetParametroFindAll_ParametroDocs)
  // GetParametroFindAll(
  //   @Query() extraFieldDto: GetParametroFindAllQuery,
  //   @GetUser() user: IUserJWT,
  //   @Query('expand', ExpandPipe.create(Parametro.getExpandFields()))
  //   expand?: string[],
  // ): Promise<IResponseDefault<GetParametroFindAllResponse[]>> {
  //   extraFieldDto.expandRepo = expand;
  //   return this._service.findAll(user, extraFieldDto);
  // }

  // @Post()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PostParametroCreate_ParametroDocs)
  // PostParametroCreate(
  //   @Body() createDto: PostParametroCreateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PostParametroCreateResponse>> {
  //   return this._service.create(createDto, user);
  // }
}
