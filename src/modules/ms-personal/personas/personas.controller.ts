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
  ControllerPersonaDocs,
  DeletePersonaRemove_PersonaDocs,
  GetPersonaFindAll_PersonaDocs,
  GetPersonaFindOne_PersonaDocs,
  PatchPersonaToggle_PersonaDocs,
  PatchPersonaUpdate_PersonaDocs,
  PostPersonaCreate_PersonaDocs,
} from './docs';
import { IResponseDefault } from 'src/common/functions/response-default.function';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import {
  Persona,
  DeletePersonaRemoveParam,
  DeletePersonaRemoveResponse,
  GetPersonaFindAllQuery,
  GetPersonaFindAllResponse,
  GetPersonaFindOneParam,
  GetPersonaFindOneQuery,
  GetPersonaFindOneResponse,
  PatchPersonaToggleParam,
  PatchPersonaToggleResponse,
  PatchPersonaUpdateBody,
  PatchPersonaUpdateParam,
  PatchPersonaUpdateResponse,
  PostPersonaCreateBody,
  PostPersonaCreateResponse,
} from './dtos';
import { ApiEndpointDoc } from 'src/common/decorators/api-docs.decorator';
import { ExpandPipe } from 'src/common/pipes/expand-columns.pipe';
import { PersonasService } from './services/personas.service';

@ControllerPersonaDocs()
export class PersonasController {
  constructor(private readonly _service: PersonasService) {}
  // @Patch(':id/toggle')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchPersonaToggle_PersonaDocs)
  // PatchPersonaToggle(
  //   @Param() paramDto: PatchPersonaToggleParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchPersonaToggleResponse>> {
  //   return this._service.toggle(user, paramDto.id);
  // }

  // @Patch(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchPersonaUpdate_PersonaDocs)
  // PatchPersonaUpdate(
  //   @Param() paramDto: PatchPersonaUpdateParam,
  //   @Body() updateDto: PatchPersonaUpdateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchPersonaUpdateResponse>> {
  //   return this._service.update(updateDto, paramDto.id, user);
  // }

  // @Delete(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(DeletePersonaRemove_PersonaDocs)
  // DeletePersonaRemove(
  //   @Param() paramDto: DeletePersonaRemoveParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<DeletePersonaRemoveResponse>> {
  //   return this._service.remove(paramDto.id, user);
  // }

  // @Get(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(GetPersonaFindOne_PersonaDocs)
  // GetPersonaFindOne(
  //   @Param() paramDto: GetPersonaFindOneParam,
  //   @Query() extraFieldDto: GetPersonaFindOneQuery,
  //   @GetUser() user: IUserJWT,
  //   @Query('expand', ExpandPipe.create(Persona.getExpandFields()))
  //   expand?: string[],
  // ): Promise<IResponseDefault<GetPersonaFindOneResponse>> {
  //   extraFieldDto.expandRepo = expand;
  //   return this._service.findOne(paramDto.id, user, extraFieldDto);
  // }

  // @Get()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(GetPersonaFindAll_PersonaDocs)
  // GetPersonaFindAll(
  //   @Query() extraFieldDto: GetPersonaFindAllQuery,
  //   @GetUser() user: IUserJWT,
  //   @Query('expand', ExpandPipe.create(Persona.getExpandFields()))
  //   expand?: string[],
  // ): Promise<IResponseDefault<GetPersonaFindAllResponse[]>> {
  //   extraFieldDto.expandRepo = expand;
  //   return this._service.findAll(user, extraFieldDto);
  // }

  // @Post()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PostPersonaCreate_PersonaDocs)
  // PostPersonaCreate(
  //   @Body() createDto: PostPersonaCreateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PostPersonaCreateResponse>> {
  //   return this._service.create(createDto, user);
  // }
}
