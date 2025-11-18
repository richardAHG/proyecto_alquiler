import {
  BadRequestException,
  ConflictException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Prisma, PrismaClient, usuarios } from 'generated/prisma';
import { UsuariosRepositoryService } from '../repositories/usuarios.repository.service';
import {
  executeTransaction,
  IResponseDefault,
  IResponsePagination,
  responseDefault,
} from 'src/common/functions/response-default.function';
import { JwtService } from '@nestjs/jwt';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import {
  DeleteUsuarioRemoveResponse,
  GetUsuarioFindAllQuery,
  GetUsuarioFindAllResponse,
  GetUsuarioFindOneQuery,
  GetUsuarioFindOneResponse,
  GetUsuarioInfoResponse,
  PatchUsuarioToggleResponse,
  PatchUsuarioUpdateBody,
  PatchUsuarioUpdateResponse,
  PostUsuarioCambiarMiContrasenaBody,
  PostUsuarioCambiarMiContrasenaResponse,
  PostUsuarioCambioContrasenaBody,
  PostUsuarioCambioContrasenaResponse,
  PostUsuarioCreateBody,
  PostUsuarioCreateResponse,
  PostUsuarioSigninBody,
  PostUsuarioSigninResponse,
  PostUsuarioSignUpBody,
  PostUsuarioSignUpResponse,
} from '../dtos';
import { IUsuarioDto } from '../interfaces';
import { HelperService } from 'src/helper/services/helper.service';
import { PersonasService } from 'src/modules/ms-personal/personas/services/personas.service';
import { PersonaRolService } from '../../persona_rol/services/persona_rol.service';
import { UsuariosQueryService } from './usuarios-query.service';
import { PersonasRepositoryService } from 'src/modules/ms-personal/personas/repositories/personas.repository.service';
import { GlobalRolEnum } from 'src/helper/enums/global_rol.enum';
import { IJwtPayload } from 'src/common/interfaces/jwt-payload.interface';

type ClientManager = PrismaClient;
type ClientRepository = usuarios;
type ClienteWhereRepository = Prisma.usuariosWhereInput;
type ClienteSelectRepository = Prisma.usuariosSelect;
type ClienteOrderRepository = Prisma.usuariosOrderByWithRelationInput[];

@Injectable()
export class UsuariosService {
  private ownerName = UsuariosService.name;
  private _entityManager = new PrismaClient();
  constructor(
    // private readonly _logger: LoggerCustomService,
    private readonly _repositoryService: UsuariosRepositoryService,
    private readonly _repositoryQueryService: UsuariosQueryService,
    private readonly _jwtService: JwtService,
    private readonly _personaRepositoryService: PersonasRepositoryService,
    private readonly _personaRolService: PersonaRolService,
    private readonly _helperService: HelperService,
  ) {
    // moment.tz.setDefault('America/Lima');
    // this._logger.assignedOwnerName(this.ownerName);
  }

  async findOneCustom(
    where: ClienteWhereRepository,
    select?: ClienteSelectRepository,
    orderBy?: ClienteOrderRepository,
  ): Promise<ClientRepository> {
    const data = await this._repositoryService.findOneCustom(
      where,
      select,
      orderBy,
    );
    // this._logger.info({
    //   message: `Datos de usuarios - custom - response`,
    //   data: {
    //     context: `${this.ownerName}.${this.findOneCustom.name}.response`,
    //     request: {
    //       where,
    //       select,
    //       orderBy,
    //     },
    //     response: data,
    //   },
    // });
    return data;
  }

  async findManyCustom(
    where: ClienteWhereRepository,
    select?: ClienteSelectRepository,
    orderBy?: ClienteOrderRepository,
    skip?: number,
    take?: number,
  ): Promise<ClientRepository[]> {
    const data = await this._repositoryService.findManyCustom(
      where,
      select,
      orderBy,
      skip,
      take,
    );
    return data;
  }

  async create(
    createDto: PostUsuarioCreateBody,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PostUsuarioCreateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        await this.validadUnico(createDto, true);
        const response = await this._repositoryService.create(
          {
            ...createDto,
            creado_en: new Date(),
            creado_por: user.id,
            password: await this._helperService.encryptParameter(
              createDto.password,
            ),
          },
          _transact,
        );

        return response;
      } catch (error) {
        throw error;
      }
    };

    const { data: response, meta } = await executeTransaction<
      IResponsePagination<PostUsuarioCreateResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso creado' : 'Error al crear';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async findAll(
    user: IUserJWT,
    extraFieldDto: GetUsuarioFindAllQuery,
  ): Promise<IResponseDefault<GetUsuarioFindAllResponse[]>> {
    const { data: response, meta } = await this._repositoryService.findAll({
      ...extraFieldDto,
    });
    const data = response;
    const success = !!data;
    const message = meta.total > 0 ? 'Recursos encontrados' : 'Sin recursos';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async findOne(
    id: number,
    user: IUserJWT,
    extraFieldDto?: GetUsuarioFindOneQuery,
  ): Promise<IResponseDefault<GetUsuarioFindOneResponse>> {
    const { data: response, meta } = await this._repositoryService.findOne(id, {
      ...extraFieldDto,
    });
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso encontrado' : 'Recurso no existe';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async update(
    updateDto: PatchUsuarioUpdateBody,
    id: number,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PatchUsuarioUpdateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        const dataOld = await this.findOne(id, user, {});
        await this.validadUnico(updateDto, false, dataOld.data);
        if (updateDto.password !== undefined) {
          updateDto.password = await this._helperService.encryptParameter(
            updateDto.password,
          );
        }
        const response = await this._repositoryService.update(
          {
            ...updateDto,
            modificado_en: new Date(),
            modificado_por: user.id,
          },
          id,
          _transact,
        );
        return response;
      } catch (error) {
        throw error;
      }
    };
    const { data: response, meta } = await executeTransaction<
      IResponsePagination<PatchUsuarioUpdateResponse>
    >(execute, manage, this._entityManager);

    const data = response;
    const success = !!data;
    const message = success ? 'Recurso modificado' : 'Error al modificar';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async updateUser(
    updateDto: PatchUsuarioUpdateBody,
    id: number,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<boolean>> {
    const execute = async (_transact: ClientManager) => {
      try {
        const dataOld = await this.findOneCustom({
          fk_persona_id: id,
          estado: true,
        });
        const { correo, direccion, nombre, ...properties } = updateDto;
        const response = await this.update(
          properties,
          dataOld.id,
          user,
          _transact,
        );
        await this._personaRepositoryService.update(
          { correo, direccion, nombre },
          id,
          _transact,
        );
        return true;
      } catch (error) {
        throw error;
      }
    };
    const response = await executeTransaction<boolean>(
      execute,
      manage,
      this._entityManager,
    );

    const data = response;
    const success = !!data;
    const message = success ? 'Recurso modificado' : 'Error al modificar';
    return responseDefault(data, message, success, HttpStatus.OK, {
      total: 1,
      limit: 1,
    });
  }

  async toggle(
    user: IUserJWT,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PatchUsuarioToggleResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        const dataOld = await this.findOne(id, user, {});
        const response = await this._repositoryService.update(
          {
            activo: !dataOld.data.activo,
            modificado_en: new Date(),
            modificado_por: user.id,
          },
          id,
          _transact,
        );
        return response;
      } catch (error) {
        throw error;
      }
    };
    const { data: response, meta } = await executeTransaction<
      IResponsePagination<PatchUsuarioToggleResponse>
    >(execute, manage, this._entityManager);

    const data = response;
    const success = !!data;
    const message = data.activo ? 'Recurso activado' : 'Recurso desactivado';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async remove(
    id: number,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<DeleteUsuarioRemoveResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        const dataOld = await this.findOne(id, user, {});
        const response = await this._repositoryService.remove(
          { eliminado_en: new Date(), eliminado_por: user.id },
          id,
          _transact,
        );
        return response;
      } catch (error) {
        throw error;
      }
    };

    const { data: response, meta } = await executeTransaction<
      IResponsePagination<DeleteUsuarioRemoveResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso eliminado' : 'Error al eliminar';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  //TODO: EXTRAPATTERNS

  async signin(
    customDto: PostUsuarioSigninBody,
    manage?: PrismaClient,
  ): Promise<IResponseDefault<string>> {
    const execute = async (_transact: PrismaClient) => {
      try {
        const usuario = await this.validarUsuarioRol(
          customDto.usuario,
          customDto.rol_id,
          false,
        );
        if (
          !this._helperService.compareEncryptedPassword(
            customDto.password,
            usuario.password,
          )
        )
          throw new BadRequestException('Credenciales incorrectas');
        const { data: persona } = await this._personaRepositoryService.findOne(
          usuario.fk_persona_id,
        );

        const payload: IJwtPayload = {
          id: usuario.id,
          rolId: customDto.rol_id,
          username:
            persona.nombre +
            ' ' +
            persona.apellido_paterno +
            ' ' +
            persona.apellido_materno,
        };
        return this.signJWT(payload);
      } catch (error) {
        throw error;
      }
    };
    const response = await executeTransaction<string>(
      execute,
      manage,
      this._entityManager,
    );
    const data = response;
    const success = !!data;
    const message = success ? 'Credenciales obtenidas' : 'Error al obtener';
    return responseDefault(response, message, success, HttpStatus.OK, {
      limit: 1,
      total: 1,
    });
  }

  async signup(
    customDto: PostUsuarioSignUpBody,
    manage?: PrismaClient,
  ): Promise<IResponseDefault<PostUsuarioSignUpResponse>> {
    const execute = async (_transact: PrismaClient) => {
      try {
        const usuario = await this.validarUsuarioRol(
          customDto.usuario,
          GlobalRolEnum.CLIENTE,
          true,
        );
        if (usuario) {
          throw new BadRequestException('El correo ya existe, inicie sessión');
        }
        const auth = await this.findOneCustom({
          usuario: {
            equals: customDto.usuario?.toUpperCase(),
            mode: 'insensitive',
          },
        });
        const { data: newPersona } =
          await this._personaRepositoryService.create(
            {
              nombre: customDto.nombre,
            },
            _transact,
          );
        customDto.password = await this._helperService.encryptParameter(
          customDto.password,
        );
        const user: IUserJWT = {
          id: newPersona.id,
          rolId: GlobalRolEnum.CLIENTE,
          username: customDto.nombre,
        };
        const personaRol = await this._personaRolService.create(
          { fk_persona_id: newPersona.id, fk_rol_id: GlobalRolEnum.CLIENTE },
          user,
          _transact,
        );
        const response = await this.create(
          {
            password: customDto.password,
            usuario: customDto.usuario,
            fk_persona_id: newPersona.id,
          },
          user,
          _transact,
        );
        return new PostUsuarioSignUpResponse({ id: response.data.id });
      } catch (error) {
        throw error;
      }
    };
    const response = await executeTransaction<PostUsuarioSignUpResponse>(
      execute,
      manage,
      this._entityManager,
    );
    const data = response;
    const success = !!data;
    const message = success ? 'Registro exitoso' : 'Error al obtener';
    return responseDefault(response, message, success, HttpStatus.OK, {
      limit: 1,
      total: 1,
    });
  }

  async cambiarmicontrasena(
    user: IUserJWT,
    customDto: PostUsuarioCambiarMiContrasenaBody,
    manage?: PrismaClient,
  ): Promise<IResponseDefault<PostUsuarioCambiarMiContrasenaResponse>> {
    const execute = async (_transact: PrismaClient) => {
      try {
        const response = await this.update(
          {
            ...customDto,
          },
          user.id,
          user,
          _transact,
        );
        return new PostUsuarioCambiarMiContrasenaResponse({
          id: response.data.id,
        });
      } catch (error) {
        throw error;
      }
    };
    const response =
      await executeTransaction<PostUsuarioCambiarMiContrasenaResponse>(
        execute,
        manage,
        this._entityManager,
      );
    const data = response;
    const success = !!data;
    const message = success ? 'Password modificado' : 'Error al modificar';
    return responseDefault(data, message, success, HttpStatus.OK, {
      limit: 1,
      total: 1,
    });
  }

  async info(
    user: IUserJWT,
  ): Promise<IResponseDefault<GetUsuarioInfoResponse>> {
    const { data: persona } = await this._personaRepositoryService.findOne(
      user.id,
    );
    const response = new GetUsuarioInfoResponse({
      usuario_id: user.id,
      nombre_completo: (
        persona.nombre +
        ' ' +
        (persona.apellido_paterno || '') +
        ' ' +
        (persona.apellido_materno || '')
      ).trim(),
    });
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso encontrado' : 'No encontrado';
    return responseDefault(data, message, success, HttpStatus.OK, {
      total: 1,
      limit: 1,
    });
  }

  async cambiocontrasena(
    id: number,
    customDto: PostUsuarioCambioContrasenaBody,
    manage?: PrismaClient,
  ): Promise<IResponseDefault<PostUsuarioCambioContrasenaResponse>> {
    const execute = async (_transact: PrismaClient) => {
      try {
        const usuario = await this._repositoryService.findOne(id);
        const hashPassword = await this._helperService.encryptParameter(
          customDto.password,
        );
        const response = await this._repositoryService.update(
          {
            password: hashPassword,
          },
          id,
        );
        return new PostUsuarioCambioContrasenaResponse({ id });
      } catch (error) {
        throw error;
      }
    };
    const response =
      await executeTransaction<PostUsuarioCambioContrasenaResponse>(
        execute,
        manage,
        this._entityManager,
      );
    const data = response;
    const success = !!data;
    const message = success ? 'Password modificado' : 'Error al modificar';
    return responseDefault(data, message, success, HttpStatus.OK, {
      limit: 1,
      total: 1,
    });
  }

  private async validadUnico(
    updateDto: Partial<IUsuarioDto>,
    isCreate = false,
    dataOld?: Partial<ClientRepository>,
  ): Promise<void> {
    const { usuario } = updateDto;
    if (!usuario) return;

    const hasChangesOldData =
      !dataOld ||
      Object.keys(updateDto).some(
        (key) =>
          JSON.stringify(updateDto[key]) !== JSON.stringify(dataOld[key]),
      );

    if (!hasChangesOldData && !isCreate) return;

    const data = await this.findOneCustom({ usuario, estado: true });
    if (data) throw new ConflictException('Recurso ya existe');
  }

  private signJWT(payload: IUserJWT) {
    return this._jwtService.sign(payload);
  }

  private async validarUsuarioRol(
    correo: string,
    rol_id: number,
    isSingUp = false,
  ) {
    const user = await this._repositoryQueryService.validarCorreoPorRol(
      correo,
      rol_id,
    );

    if (isSingUp) {
      return user;
    }

    if (!user) {
      throw new UnauthorizedException('No tiene acceso');
    }
    return user;
  }
}
