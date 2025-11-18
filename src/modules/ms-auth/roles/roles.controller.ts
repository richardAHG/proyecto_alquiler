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
  ControllerRolDocs,
  GetRolFindAll_RolDocs,
  PostRolCreate_RolDocs,
  DeleteRolRemove_RolDocs,
  GetRolFindOne_RolDocs,
  PatchRolToggle_RolDocs,
  PatchRolUpdate_RolDocs,
} from './docs';
import {
  DeleteRolRemoveParam,
  DeleteRolRemoveResponse,
  Rol,
  GetRolFindAllQuery,
  GetRolFindAllResponse,
  GetRolFindOneParam,
  GetRolFindOneQuery,
  GetRolFindOneResponse,
  PatchRolToggleParam,
  PatchRolToggleResponse,
  PatchRolUpdateBody,
  PatchRolUpdateParam,
  PatchRolUpdateResponse,
  PostRolCreateBody,
  PostRolCreateResponse,
} from './dtos';
import { IResponseDefault } from 'src/common/functions/response-default.function';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { ApiEndpointDoc } from 'src/common/decorators/api-docs.decorator';
import { ExpandPipe } from 'src/common/pipes/expand-columns.pipe';
import { RolesService } from './services/roles.service';
import { GlobalRolEnum } from 'src/helper/enums/global_rol.enum';
import { HelperService } from 'src/helper/services/helper.service';

@ControllerRolDocs()
export class RolesController {
  constructor(private readonly _service: RolesService) {}

  // @Patch(':id/toggle')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchRolToggle_RolDocs)
  // PatchRolToggle(
  //   @Param() paramDto: PatchRolToggleParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchRolToggleResponse>> {
  //   return this._service.toggle(user, paramDto.id);
  // }

  // @Patch(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchRolUpdate_RolDocs)
  // PatchRolUpdate(
  //   @Param() paramDto: PatchRolUpdateParam,
  //   @Body() updateDto: PatchRolUpdateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchRolUpdateResponse>> {
  //   return this._service.update(updateDto, paramDto.id, user);
  // }

  // @Delete(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(DeleteRolRemove_RolDocs)
  // DeleteRolRemove(
  //   @Param() paramDto: DeleteRolRemoveParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<DeleteRolRemoveResponse>> {
  //   return this._service.remove(paramDto.id, user);
  // }

  @Get('listar-personas-reservas')
  @HttpCode(HttpStatus.OK)
  @ApiEndpointDoc(GetRolFindOne_RolDocs)
  GetRolFindOne(
    @Query() extraFieldDto: GetRolFindOneQuery,
    @GetUser() user: IUserJWT,
    @Query('expand', ExpandPipe.create(Rol.getExpandFields()))
    expand?: string[],
  ): Promise<IResponseDefault<GetRolFindOneResponse>> {
    // const roles = [GlobalRolEnum.ADMINISTRADOR];
    // HelperService.validateEndpoint(roles, user);
    extraFieldDto.expandRepo = expand;
    return this._service.findOne(GlobalRolEnum.CLIENTE, user, extraFieldDto);
  }

  // @Get()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(GetRolFindAll_RolDocs)
  // GetRolFindAll(
  //   @Query() extraFieldDto: GetRolFindAllQuery,
  //   @GetUser() user: IUserJWT,
  //   @Query('expand', ExpandPipe.create(Rol.getExpandFields()))
  //   expand?: string[],
  // ): Promise<IResponseDefault<GetRolFindAllResponse[]>> {
  //   extraFieldDto.expandRepo = expand;
  //   return this._service.findAll(user, extraFieldDto);
  // }

  // @Post()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PostRolCreate_RolDocs)
  // PostRolCreate(
  //   @Body() createDto: PostRolCreateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PostRolCreateResponse>> {
  //   return this._service.create(createDto, user);
  // }
}
