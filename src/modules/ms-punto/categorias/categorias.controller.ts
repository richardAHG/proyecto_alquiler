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
import { CategoriasService } from './services/categorias.service';
import {
  ControllerCategoriaDocs,
  DeleteCategoriaRemove_CategoriaDocs,
  GetCategoriaFindAll_CategoriaDocs,
  GetCategoriaFindOne_CategoriaDocs,
  PatchCategoriaToggle_CategoriaDocs,
  PatchCategoriaUpdate_CategoriaDocs,
  PostCategoriaCreate_CategoriaDocs,
} from './docs';
import { IResponseDefault } from 'src/common/functions/response-default.function';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import {
  Categoria,
  DeleteCategoriaRemoveParam,
  DeleteCategoriaRemoveResponse,
  GetCategoriaFindAllQuery,
  GetCategoriaFindAllResponse,
  GetCategoriaFindOneParam,
  GetCategoriaFindOneQuery,
  GetCategoriaFindOneResponse,
  PatchCategoriaToggleParam,
  PatchCategoriaToggleResponse,
  PatchCategoriaUpdateBody,
  PatchCategoriaUpdateParam,
  PatchCategoriaUpdateResponse,
  PostCategoriaCreateBody,
  PostCategoriaCreateResponse,
} from './dtos';
import { ApiEndpointDoc } from 'src/common/decorators/api-docs.decorator';
import { ExpandPipe } from 'src/common/pipes/expand-columns.pipe';
import { GlobalRolEnum } from 'src/helper/enums/global_rol.enum';
import { HelperService } from 'src/helper/services/helper.service';

@ControllerCategoriaDocs()
export class CategoriasController {
  constructor(private readonly _service: CategoriasService) {}

  // @Patch(':id/toggle')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchCategoriaToggle_CategoriaDocs)
  // PatchCategoriaToggle(
  //   @Param() paramDto: PatchCategoriaToggleParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchCategoriaToggleResponse>> {
  //   const roles = [GlobalRolEnum.ADMINISTRADOR];
  //   HelperService.validateEndpoint(roles, user);
  //   return this._service.toggle(user, paramDto.id);
  // }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(PatchCategoriaUpdate_CategoriaDocs)
  PatchCategoriaUpdate(
    @Param() paramDto: PatchCategoriaUpdateParam,
    @Body() updateDto: PatchCategoriaUpdateBody,
    @GetUser() user: IUserJWT,
  ): Promise<IResponseDefault<PatchCategoriaUpdateResponse>> {
    const roles = [GlobalRolEnum.ADMINISTRADOR];
    HelperService.validateEndpoint(roles, user);
    return this._service.update(updateDto, paramDto.id, user);
  }

  // @Delete(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(DeleteCategoriaRemove_CategoriaDocs)
  // DeleteCategoriaRemove(
  //   @Param() paramDto: DeleteCategoriaRemoveParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<DeleteCategoriaRemoveResponse>> {
  //   return this._service.remove(paramDto.id, user);
  // }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(GetCategoriaFindOne_CategoriaDocs)
  GetCategoriaFindOne(
    @Param() paramDto: GetCategoriaFindOneParam,
    @Query() extraFieldDto: GetCategoriaFindOneQuery,
    @GetUser() user: IUserJWT,
    @Query('expand', ExpandPipe.create(Categoria.getExpandFields()))
    expand?: string[],
  ): Promise<IResponseDefault<GetCategoriaFindOneResponse>> {
    extraFieldDto.expandRepo = expand;
    return this._service.findOne(paramDto.id, user, extraFieldDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(GetCategoriaFindAll_CategoriaDocs)
  GetCategoriaFindAll(
    @Query() extraFieldDto: GetCategoriaFindAllQuery,
    @GetUser() user: IUserJWT,
    @Query('expand', ExpandPipe.create(Categoria.getExpandFields()))
    expand?: string[],
  ): Promise<IResponseDefault<GetCategoriaFindAllResponse[]>> {
    extraFieldDto.expandRepo = expand;
    return this._service.findAll(user, extraFieldDto);
  }

  @Post()
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(PostCategoriaCreate_CategoriaDocs)
  PostCategoriaCreate(
    @Body() createDto: PostCategoriaCreateBody,
    @GetUser() user: IUserJWT,
  ): Promise<IResponseDefault<PostCategoriaCreateResponse>> {
    const roles = [GlobalRolEnum.ADMINISTRADOR];
    HelperService.validateEndpoint(roles, user);
    return this._service.create(createDto, user);
  }
}
