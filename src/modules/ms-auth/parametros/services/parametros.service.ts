import { ConflictException, HttpStatus, Injectable } from '@nestjs/common';
import {
  executeTransaction,
  IResponseDefault,
  IResponsePagination,
  responseDefault,
} from 'src/common/functions/response-default.function';
import { parametros, Prisma, PrismaClient } from 'generated/prisma';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { ParametrosRepositoryService } from '../repositories/parametros.repository.service';
import {
  DeleteParametroRemoveResponse,
  GetParametroFindAllQuery,
  GetParametroFindAllResponse,
  GetParametroFindOneQuery,
  GetParametroFindOneResponse,
  PatchParametroToggleResponse,
  PatchParametroUpdateBody,
  PatchParametroUpdateResponse,
  PostParametroCreateBody,
  PostParametroCreateResponse,
} from '../dtos';
import { IParametroDto } from '../interfaces';

type ClientManager = PrismaClient;
type ClientRepository = parametros;
type ClienteWhereRepository = Prisma.parametrosWhereInput;
type ClienteSelectRepository = Prisma.parametrosSelect;
type ClienteOrderRepository = Prisma.parametrosOrderByWithRelationInput[];

@Injectable()
export class ParametrosService {
  private ownerName = ParametrosService.name;
  private _entityManager = new PrismaClient();
  constructor(
    // private readonly _logger: LoggerCustomService,
    private readonly _repositoryService: ParametrosRepositoryService,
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
    //   message: `Datos de parametros - custom - response`,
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
    createDto: PostParametroCreateBody,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PostParametroCreateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        await this.validadUnico(createDto, true);
        const valor: number =
          await this.valorMaximoGrupoIncrementado(createDto);
        const response = await this._repositoryService.create(
          {
            ...createDto,
            valor,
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
      IResponsePagination<PostParametroCreateResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso creado' : 'Error al crear';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async findAll(
    user: IUserJWT,
    extraFieldDto: GetParametroFindAllQuery,
  ): Promise<IResponseDefault<GetParametroFindAllResponse[]>> {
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
    extraFieldDto?: GetParametroFindOneQuery,
  ): Promise<IResponseDefault<GetParametroFindOneResponse>> {
    const { data: response, meta } = await this._repositoryService.findOne(id, {
      ...extraFieldDto,
    });
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso encontrado' : 'Recurso no existe';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async update(
    updateDto: PatchParametroUpdateBody,
    id: number,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PatchParametroUpdateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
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
      IResponsePagination<PatchParametroUpdateResponse>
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
  ): Promise<IResponseDefault<PatchParametroToggleResponse>> {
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
      IResponsePagination<PatchParametroToggleResponse>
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
  ): Promise<IResponseDefault<DeleteParametroRemoveResponse>> {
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
      IResponsePagination<DeleteParametroRemoveResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso eliminado' : 'Error al eliminar';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  private async validadUnico(
    updateDto: Partial<IParametroDto>,
    isCreate = false,
    dataOld?: Partial<ClientRepository>,
  ): Promise<void> {
    const { nombre, grupo, fk_persona_id } = updateDto;
    if (!nombre && !grupo) return;

    const hasChangesOldData =
      !dataOld ||
      Object.keys(updateDto).some(
        (key) =>
          JSON.stringify(updateDto[key]) !== JSON.stringify(dataOld[key]),
      );

    if (!hasChangesOldData && !isCreate) return;

    const data = await this.findOneCustom({
      nombre,
      grupo: {
        equals: grupo?.toUpperCase(),
        mode: 'insensitive',
      },
      fk_persona_id,
      estado: true,
    });
    if (data) throw new ConflictException('Recurso ya existe');
  }

  private async valorMaximoGrupoIncrementado(
    createDto: PostParametroCreateBody,
  ): Promise<number> {
    const lastRecord = await this.findOneCustom(
      {
        grupo: {
          equals: createDto.grupo?.toUpperCase(),
          mode: 'insensitive',
        },
        estado: true,
        OR: [
          // Incluir parámetros generales (tenant null)
          { fk_persona_id: null },
          // Y parámetros del tenant específico si se está creando uno dedicado
          { fk_persona_id: createDto.fk_persona_id },
        ],
      },
      {
        valor: true,
      },
      [
        {
          valor: 'desc', // Ordenamos descendente para obtener el máximo
        },
      ],
    );

    return (lastRecord?.valor ?? 0) + 1;
  }
}
