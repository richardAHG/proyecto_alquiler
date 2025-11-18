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
  ControllerPersonaRolDocs,
  GetPersonaRolFindAll_PersonaRolDocs,
  PostPersonaRolCreate_PersonaRolDocs,
  DeletePersonaRolRemove_PersonaRolDocs,
  GetPersonaRolFindOne_PersonaRolDocs,
  PatchPersonaRolToggle_PersonaRolDocs,
  PatchPersonaRolUpdate_PersonaRolDocs,
} from './docs';
import {
  DeletePersonaRolRemoveParam,
  DeletePersonaRolRemoveResponse,
  PersonaRol,
  GetPersonaRolFindAllQuery,
  GetPersonaRolFindAllResponse,
  GetPersonaRolFindOneParam,
  GetPersonaRolFindOneQuery,
  GetPersonaRolFindOneResponse,
  PatchPersonaRolToggleParam,
  PatchPersonaRolToggleResponse,
  PatchPersonaRolUpdateBody,
  PatchPersonaRolUpdateParam,
  PatchPersonaRolUpdateResponse,
  PostPersonaRolCreateBody,
  PostPersonaRolCreateResponse,
} from './dtos';
import { IResponseDefault } from 'src/common/functions/response-default.function';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { ApiEndpointDoc } from 'src/common/decorators/api-docs.decorator';
import { ExpandPipe } from 'src/common/pipes/expand-columns.pipe';
import { PersonaRolService } from './services/persona_rol.service';

@ControllerPersonaRolDocs()
export class PersonaRolController {
  constructor(private readonly _service: PersonaRolService) {}

  // @Patch(':id/toggle')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchPersonaRolToggle_PersonaRolDocs)
  // PatchPersonaRolToggle(
  //   @Param() paramDto: PatchPersonaRolToggleParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchPersonaRolToggleResponse>> {
  //   return this._service.toggle(user, paramDto.id);
  // }

  // @Patch(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PatchPersonaRolUpdate_PersonaRolDocs)
  // PatchPersonaRolUpdate(
  //   @Param() paramDto: PatchPersonaRolUpdateParam,
  //   @Body() updateDto: PatchPersonaRolUpdateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PatchPersonaRolUpdateResponse>> {
  //   return this._service.update(updateDto, paramDto.id, user);
  // }

  // @Delete(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(DeletePersonaRolRemove_PersonaRolDocs)
  // DeletePersonaRolRemove(
  //   @Param() paramDto: DeletePersonaRolRemoveParam,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<DeletePersonaRolRemoveResponse>> {
  //   return this._service.remove(paramDto.id, user);
  // }

  // @Get(':id')
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(GetPersonaRolFindOne_PersonaRolDocs)
  // GetPersonaRolFindOne(
  //   @Param() paramDto: GetPersonaRolFindOneParam,
  //   @Query() extraFieldDto: GetPersonaRolFindOneQuery,
  //   @GetUser() user: IUserJWT,
  //   @Query('expand', ExpandPipe.create(PersonaRol.getExpandFields()))
  //   expand?: string[],
  // ): Promise<IResponseDefault<GetPersonaRolFindOneResponse>> {
  //   extraFieldDto.expandRepo = expand;
  //   return this._service.findOne(paramDto.id, user, extraFieldDto);
  // }

  // @Get()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(GetPersonaRolFindAll_PersonaRolDocs)
  // GetPersonaRolFindAll(
  //   @Query() extraFieldDto: GetPersonaRolFindAllQuery,
  //   @GetUser() user: IUserJWT,
  //   @Query('expand', ExpandPipe.create(PersonaRol.getExpandFields()))
  //   expand?: string[],
  // ): Promise<IResponseDefault<GetPersonaRolFindAllResponse[]>> {
  //   extraFieldDto.expandRepo = expand;
  //   return this._service.findAll(user, extraFieldDto);
  // }

  // @Post()
  // @HttpCode(HttpStatus.OK)
  // @ApiEndpointDoc(PostPersonaRolCreate_PersonaRolDocs)
  // PostPersonaRolCreate(
  //   @Body() createDto: PostPersonaRolCreateBody,
  //   @GetUser() user: IUserJWT,
  // ): Promise<IResponseDefault<PostPersonaRolCreateResponse>> {
  //   return this._service.create(createDto, user);
  // }
}
