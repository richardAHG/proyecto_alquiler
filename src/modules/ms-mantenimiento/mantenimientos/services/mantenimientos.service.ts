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
import { mantenimientos, Prisma, PrismaClient } from 'generated/prisma';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { MantenimientosRepositoryService } from '../repositories/mantenimientos.repository.service';
import {
  DeleteMantenimientoRemoveResponse,
  GetMantenimientoFindAllQuery,
  GetMantenimientoFindAllResponse,
  GetMantenimientoFindOneQuery,
  GetMantenimientoFindOneResponse,
  PatchMantenimientoChangeStateBody,
  PatchMantenimientoChangeStateResponse,
  PatchMantenimientoToggleResponse,
  PatchMantenimientoUpdateBody,
  PatchMantenimientoUpdateResponse,
  PostMantenimientoCreateBody,
  PostMantenimientoCreateResponse,
} from '../dtos';
import { IMantenimientoDto } from '../interfaces';
import { ParametrosRepositoryService } from 'src/modules/ms-auth/parametros/repositories/parametros.repository.service';
import { EquiposRepositoryService } from 'src/modules/ms-punto/equipos/repositories/equipos.repository.service';
import { HelperService } from 'src/helper/services/helper.service';
import { EquiposService } from 'src/modules/ms-punto/equipos/services/equipos.service';
import { ParametrosService } from 'src/modules/ms-auth/parametros/services/parametros.service';

type ClientManager = PrismaClient;
type ClientRepository = mantenimientos;
type ClienteWhereRepository = Prisma.mantenimientosWhereInput;
type ClienteSelectRepository = Prisma.mantenimientosSelect;
type ClienteOrderRepository = Prisma.mantenimientosOrderByWithRelationInput[];

@Injectable()
export class MantenimientosService {
  private ownerName = MantenimientosService.name;
  private _entityManager = new PrismaClient();
  constructor(
    // private readonly _logger: LoggerCustomService,
    private readonly _repositoryService: MantenimientosRepositoryService,
    private readonly _helperService: HelperService,
    private readonly _parametrosService: ParametrosService,
    private readonly _equiposService: EquiposService,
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
    //   message: `Datos de mantenimientos - custom - response`,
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
    createDto: PostMantenimientoCreateBody,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PostMantenimientoCreateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        await this.validadUnico(createDto, true);
        const response = await this._repositoryService.create(
          {
            ...createDto,
            creado_en: new Date(),
            creado_por: user.id,
            p_estado_mantenimiento_id: 1,
          },
          _transact,
        );

        return response;
      } catch (error) {
        throw error;
      }
    };

    const { data: response, meta } = await executeTransaction<
      IResponsePagination<PostMantenimientoCreateResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso creado' : 'Error al crear';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async findAll(
    user: IUserJWT,
    extraFieldDto: GetMantenimientoFindAllQuery,
  ): Promise<IResponseDefault<GetMantenimientoFindAllResponse[]>> {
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
    extraFieldDto?: GetMantenimientoFindOneQuery,
  ): Promise<IResponseDefault<GetMantenimientoFindOneResponse>> {
    const { data: response, meta } = await this._repositoryService.findOne(id, {
      ...extraFieldDto,
    });
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso encontrado' : 'Recurso no existe';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async update(
    updateDto: PatchMantenimientoUpdateBody,
    id: number,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PatchMantenimientoUpdateResponse>> {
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
      IResponsePagination<PatchMantenimientoUpdateResponse>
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
  ): Promise<IResponseDefault<PatchMantenimientoToggleResponse>> {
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
      IResponsePagination<PatchMantenimientoToggleResponse>
    >(execute, manage, this._entityManager);

    const data = response;
    const success = !!data;
    const message = data.activo ? 'Recurso activado' : 'Recurso desactivado';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async resolver(
    id: number,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PatchMantenimientoChangeStateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        const dataOld = await this.findOne(id, user, {});
        if (dataOld.data.p_estado_mantenimiento_id == 2) {
          throw new BadRequestException('Mantenimiento ya solucionado');
        }
        const { data: equipo } = await this._equiposService.findOne(
          dataOld.data.fk_equipo_id,
          user,
        );
        await this._equiposService.update(
          {
            stock_disponible: equipo.stock_disponible + dataOld.data.cantidad,
          },
          dataOld.data.fk_equipo_id,
          user,
          _transact,
        );
        const response = await this._repositoryService.update(
          {
            fecha_resolucion: new Date(),
            p_estado_mantenimiento_id: 2,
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
      IResponsePagination<PatchMantenimientoChangeStateResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso resuelto' : 'Error al modificar';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async remove(
    id: number,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<DeleteMantenimientoRemoveResponse>> {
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
      IResponsePagination<DeleteMantenimientoRemoveResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso eliminado' : 'Error al eliminar';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  private async validadUnico(
    updateDto: Partial<IMantenimientoDto>,
    isCreate = false,
    dataOld?: Partial<ClientRepository>,
  ): Promise<void> {
    // const {  } = updateDto;
    // if (!numero_documento) return;

    const hasChangesOldData =
      !dataOld ||
      Object.keys(updateDto).some(
        (key) =>
          JSON.stringify(updateDto[key]) !== JSON.stringify(dataOld[key]),
      );

    if (!hasChangesOldData && !isCreate) return;

    // const data = await this.findOneCustom({
    //   numero_documento,
    //   estado: true,
    // });
    // if (data) throw new ConflictException('Recurso ya existe');
  }
}
