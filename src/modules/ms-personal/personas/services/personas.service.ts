import {
  BadRequestException,
  ConflictException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import {
  executeTransaction,
  IResponseDefault,
  IResponsePagination,
  responseDefault,
} from 'src/common/functions/response-default.function';
import { personas, Prisma, PrismaClient } from 'generated/prisma';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { PersonasRepositoryService } from '../repositories/personas.repository.service';
import {
  DeletePersonaRemoveResponse,
  GetPersonaFindAllQuery,
  GetPersonaFindAllResponse,
  GetPersonaFindOneQuery,
  GetPersonaFindOneResponse,
  PatchPersonaToggleResponse,
  PatchPersonaUpdateBody,
  PatchPersonaUpdateResponse,
  PostPersonaCreateBody,
  PostPersonaCreateResponse,
} from '../dtos';
import { IPersonaDto } from '../interfaces';
import { ParametrosRepositoryService } from 'src/modules/ms-auth/parametros/repositories/parametros.repository.service';
import { ParametrosService } from 'src/modules/ms-auth/parametros/services/parametros.service';

type ClientManager = PrismaClient;
type ClientRepository = personas;
type ClienteWhereRepository = Prisma.personasWhereInput;
type ClienteSelectRepository = Prisma.personasSelect;
type ClienteOrderRepository = Prisma.personasOrderByWithRelationInput[];

@Injectable()
export class PersonasService {
  private ownerName = PersonasService.name;
  private _entityManager = new PrismaClient();
  constructor(
    // private readonly _logger: LoggerCustomService,
    private readonly _parametrosService: ParametrosService,
    private readonly _repositoryService: PersonasRepositoryService,
  ) {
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
    //   message: `Datos de personas - custom - response`,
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
    createDto: PostPersonaCreateBody,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PostPersonaCreateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        if (createDto.p_documento_id !== undefined) {
          const { data: parametros } =
            await this._parametrosService.findAll(user, {
              grupo: 'TIPO_DOCUMENTO',
            });
          const parametrosValues = parametros.map((item) => item.valor);
          const tipoDocumentoExiste = parametrosValues.includes(
            createDto.p_documento_id,
          );
          if (!tipoDocumentoExiste)
            throw new BadRequestException('Parametro no valido');
        }
        await this.validadUnico(createDto, true);
        const response = await this._repositoryService.create(
          {
            ...createDto,
            creado_en: new Date(),
            creado_por: user.id,
          },
          _transact,
        );

        return response;
      } catch (error) {
        throw error;
      }
    };

    const { data: response, meta } = await executeTransaction<
      IResponsePagination<PostPersonaCreateResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso creado' : 'Error al crear';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async findAll(
    user: IUserJWT,
    extraFieldDto: GetPersonaFindAllQuery,
  ): Promise<IResponseDefault<GetPersonaFindAllResponse[]>> {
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
    extraFieldDto?: GetPersonaFindOneQuery,
  ): Promise<IResponseDefault<GetPersonaFindOneResponse>> {
    const { data: response, meta } = await this._repositoryService.findOne(id, {
      ...extraFieldDto,
    });
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso encontrado' : 'Recurso no existe';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async update(
    updateDto: PatchPersonaUpdateBody,
    id: number,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PatchPersonaUpdateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        if (updateDto.p_documento_id !== undefined) {
          const { data: parametros } = await this._parametrosService.findAll(
            user,
            {
              grupo: 'TIPO_DOCUMENTO',
            },
          );
          const parametrosValues = parametros.map((item) => item.valor);
          const tipoDocumentoExiste = parametrosValues.includes(
            updateDto.p_documento_id,
          );
          if (!tipoDocumentoExiste)
            throw new BadRequestException('Parametro no valido');
        }
        const dataOld = await this.findOne(id, user, {});
        await this.validadUnico(updateDto, false, dataOld.data);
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
      IResponsePagination<PatchPersonaUpdateResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso modificado' : 'Error al modificar';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async toggle(
    user: IUserJWT,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PatchPersonaToggleResponse>> {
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
      IResponsePagination<PatchPersonaToggleResponse>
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
  ): Promise<IResponseDefault<DeletePersonaRemoveResponse>> {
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
      IResponsePagination<DeletePersonaRemoveResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso eliminado' : 'Error al eliminar';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  private async validadUnico(
    updateDto: Partial<IPersonaDto>,
    isCreate = false,
    dataOld?: Partial<ClientRepository>,
  ): Promise<void> {
    const { numero_documento } = updateDto;
    if (!numero_documento) return;

    const hasChangesOldData =
      !dataOld ||
      Object.keys(updateDto).some(
        (key) =>
          JSON.stringify(updateDto[key]) !== JSON.stringify(dataOld[key]),
      );

    if (!hasChangesOldData && !isCreate) return;

    const data = await this.findOneCustom({
      numero_documento,
      estado: true,
    });
    if (data) throw new ConflictException('Recurso ya existe');
  }
}
