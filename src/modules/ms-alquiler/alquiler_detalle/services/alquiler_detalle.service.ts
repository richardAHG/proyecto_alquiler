import { ConflictException, HttpStatus, Injectable } from '@nestjs/common';
import {
  executeTransaction,
  IResponseDefault,
  IResponsePagination,
  responseDefault,
} from 'src/common/functions/response-default.function';
import { alquiler_detalle, Prisma, PrismaClient } from 'generated/prisma';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import {
  DeleteAlquilerDetalleRemoveResponse,
  GetAlquilerDetalleFindAllQuery,
  GetAlquilerDetalleFindAllResponse,
  GetAlquilerDetalleFindOneQuery,
  GetAlquilerDetalleFindOneResponse,
  PatchAlquilerDetalleToggleResponse,
  PatchAlquilerDetalleUpdateBody,
  PatchAlquilerDetalleUpdateResponse,
  PostAlquilerDetalleCreateBody,
  PostAlquilerDetalleCreateResponse,
} from '../dtos';
import { IAlquilerDetalleDto } from '../interfaces';
import { AlquilerDetalleRepositoryService } from '../repositories/alquiler_detalle.repository.service';
import { AlquileresRepositoryService } from '../../alquileres/repositories/alquileres.repository.service';
import { EquiposRepositoryService } from 'src/modules/ms-punto/equipos/repositories/equipos.repository.service';

type ClientManager = PrismaClient;
type ClientRepository = alquiler_detalle;
type ClienteWhereRepository = Prisma.alquiler_detalleWhereInput;
type ClienteSelectRepository = Prisma.alquiler_detalleSelect;
type ClienteOrderRepository = Prisma.alquiler_detalleOrderByWithRelationInput[];

@Injectable()
export class AlquilerDetalleService {
  private ownerName = AlquilerDetalleService.name;
  private _entityManager = new PrismaClient();
  constructor(
    // private readonly _logger: LoggerCustomService,
    private readonly _equiposRepositoryService: EquiposRepositoryService,
    private readonly _repositoryService: AlquilerDetalleRepositoryService,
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
    //   message: `Datos de alquiler_detalle - custom - response`,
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
    createDto: PostAlquilerDetalleCreateBody,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PostAlquilerDetalleCreateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        const equipo = await this._equiposRepositoryService.findOne(
          createDto.fk_equipo_id,
        );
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
      IResponsePagination<PostAlquilerDetalleCreateResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso creado' : 'Error al crear';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async findAll(
    user: IUserJWT,
    extraFieldDto: GetAlquilerDetalleFindAllQuery,
  ): Promise<IResponseDefault<GetAlquilerDetalleFindAllResponse[]>> {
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
    extraFieldDto?: GetAlquilerDetalleFindOneQuery,
  ): Promise<IResponseDefault<GetAlquilerDetalleFindOneResponse>> {
    const { data: response, meta } = await this._repositoryService.findOne(id, {
      ...extraFieldDto,
    });
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso encontrado' : 'Recurso no existe';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async update(
    updateDto: PatchAlquilerDetalleUpdateBody,
    id: number,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PatchAlquilerDetalleUpdateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        if (updateDto.fk_equipo_id !== undefined) {
          const equipo = await this._equiposRepositoryService.findOne(
            updateDto.fk_equipo_id,
          );
        }
        const dataOld = await this.findOne(id, user, {});
        await this.validadUnico(updateDto, false, {
          ...dataOld.data,
          precio: Prisma.Decimal(dataOld.data.precio),
        });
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
      IResponsePagination<PatchAlquilerDetalleUpdateResponse>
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
  ): Promise<IResponseDefault<PatchAlquilerDetalleToggleResponse>> {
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
      IResponsePagination<PatchAlquilerDetalleToggleResponse>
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
  ): Promise<IResponseDefault<DeleteAlquilerDetalleRemoveResponse>> {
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
      IResponsePagination<DeleteAlquilerDetalleRemoveResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso eliminado' : 'Error al eliminar';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  private async validadUnico(
    updateDto: Partial<IAlquilerDetalleDto>,
    isCreate = false,
    dataOld?: Partial<ClientRepository>,
  ): Promise<void> {
    const { fk_alquiler_id, fk_equipo_id } = updateDto;
    if (!fk_alquiler_id && !fk_equipo_id) return;

    const hasChangesOldData =
      !dataOld ||
      Object.keys(updateDto).some(
        (key) =>
          JSON.stringify(updateDto[key]) !== JSON.stringify(dataOld[key]),
      );

    if (!hasChangesOldData && !isCreate) return;

    const data = await this.findOneCustom({
      fk_alquiler_id,
      fk_equipo_id,
      estado: true,
    });
    if (data) throw new ConflictException('Recurso ya existe');
  }
}
