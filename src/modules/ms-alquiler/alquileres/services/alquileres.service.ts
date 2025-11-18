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
import { alquileres, Prisma, PrismaClient } from 'generated/prisma';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import {
  DeleteAlquilerRemoveResponse,
  GetAlquilerFindAllQuery,
  GetAlquilerFindAllResponse,
  GetAlquilerFindOneQuery,
  GetAlquilerFindOneResponse,
  PatchAlquilerDevolverBody,
  PatchAlquilerDevolverResponse,
  PatchAlquilerToggleResponse,
  PatchAlquilerUpdateBody,
  PatchAlquilerUpdateResponse,
  PostAlquilerAlquilarBody,
  PostAlquilerAlquilarResponse,
  PostAlquilerCreateBody,
  PostAlquilerCreateResponse,
} from '../dtos';
import { IAlquilerDto, IEquipoAlquiler } from '../interfaces';
import { AlquileresRepositoryService } from '../repositories/alquileres.repository.service';
import { HelperService } from 'src/helper/services/helper.service';
import { ParametrosRepositoryService } from 'src/modules/ms-auth/parametros/repositories/parametros.repository.service';
import { ParametrosService } from 'src/modules/ms-auth/parametros/services/parametros.service';
import { EquiposService } from 'src/modules/ms-punto/equipos/services/equipos.service';
import { AlquilerDetalleService } from '../../alquiler_detalle/services/alquiler_detalle.service';
import { GetEquipoFindOneResponse } from 'src/modules/ms-punto/equipos/dtos';
import { MantenimientosService } from 'src/modules/ms-mantenimiento/mantenimientos/services/mantenimientos.service';
import { PatchAlquilerDetalleUpdateResponse } from '../../alquiler_detalle/dtos';
import { GlobalRolEnum } from 'src/helper/enums/global_rol.enum';

type ClientManager = PrismaClient;
type ClientRepository = alquileres;
type ClienteWhereRepository = Prisma.alquileresWhereInput;
type ClienteSelectRepository = Prisma.alquileresSelect;
type ClienteOrderRepository = Prisma.alquileresOrderByWithRelationInput[];

@Injectable()
export class AlquileresService {
  private ownerName = AlquileresService.name;
  private _entityManager = new PrismaClient();
  constructor(
    // private readonly _logger: LoggerCustomService,
    private readonly _helperService: HelperService,
    private readonly _equiposService: EquiposService,
    private readonly _parametrosService: ParametrosService,
    private readonly _alquilerDetalleService: AlquilerDetalleService,
    private readonly _repositoryService: AlquileresRepositoryService,
    private readonly _mantenimientosService: MantenimientosService,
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
    //   message: `Datos de alquileres - custom - response`,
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
    createDto: PostAlquilerCreateBody,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PostAlquilerCreateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        await this.validadUnico(createDto, true);
        const response = await this._repositoryService.create(
          {
            ...createDto,
            fecha_devolucion: this._helperService.convertStringDate(
              createDto.fecha_devolucion,
            ),
            creado_en: new Date(),
            creado_por: user.id,
            p_estado_alquiler_id: 1,
          },
          _transact,
        );

        return response;
      } catch (error) {
        throw error;
      }
    };

    const { data: response, meta } = await executeTransaction<
      IResponsePagination<PostAlquilerCreateResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso creado' : 'Error al crear';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async findAll(
    user: IUserJWT,
    extraFieldDto: GetAlquilerFindAllQuery,
  ): Promise<IResponseDefault<GetAlquilerFindAllResponse[]>> {
    const isAdmin = user.rolId == GlobalRolEnum.ADMINISTRADOR;
    extraFieldDto.fk_persona_id = isAdmin
      ? extraFieldDto.fk_persona_id || undefined
      : user.id;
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
    extraFieldDto?: GetAlquilerFindOneQuery,
  ): Promise<IResponseDefault<GetAlquilerFindOneResponse>> {
    const isAdmin = user.rolId == GlobalRolEnum.ADMINISTRADOR;
    extraFieldDto.fk_persona_id = isAdmin
      ? extraFieldDto.fk_persona_id || undefined
      : user.id;
    const { data: response, meta } = await this._repositoryService.findOne(id, {
      ...extraFieldDto,
    });
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso encontrado' : 'Recurso no existe';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async update(
    updateDto: PatchAlquilerUpdateBody,
    id: number,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PatchAlquilerUpdateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        const dataOld = await this.findOne(id, user, {});
        await this.validadUnico(updateDto, false, {
          ...dataOld.data,
          sub_total: Prisma.Decimal(dataOld.data.sub_total),
        });
        const response = await this._repositoryService.update(
          {
            ...updateDto,
            fecha_devolucion: this._helperService.convertStringDate(
              updateDto.fecha_devolucion,
            ),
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
      IResponsePagination<PatchAlquilerUpdateResponse>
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
  ): Promise<IResponseDefault<PatchAlquilerToggleResponse>> {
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
      IResponsePagination<PatchAlquilerToggleResponse>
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
  ): Promise<IResponseDefault<DeleteAlquilerRemoveResponse>> {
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
      IResponsePagination<DeleteAlquilerRemoveResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso eliminado' : 'Error al eliminar';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async devolver(
    createDto: PatchAlquilerDevolverBody,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PatchAlquilerDevolverResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        const { data: response } = await this._alquilerDetalleService.update(
          {
            observacion: createDto.observacion,
            cantidad_retornada: createDto.cantidad_retornada,
          },
          createDto.alquiler_detalle_id,
          user,
          _transact,
        );
        if (createDto.cantidad_retornada > response.cantidad) {
          throw new BadRequestException('Cantidad superada');
        }
        await this._repositoryService.update(
          {
            p_estado_alquiler_id: 2,
            fecha_devolucion: new Date(),
          }, //ALQUIER_ESTADO2: DEVUELTO_PARCIAL
          response.fk_alquiler_id,
          _transact,
        );
        const { data: equipoItem } = await this._equiposService.findOne(
          response.fk_equipo_id,
          user,
        );
        await this._equiposService.update(
          {
            stock_disponible:
              equipoItem.stock_disponible + createDto.cantidad_retornada,
          },
          equipoItem.id,
          user,
          _transact,
        );
        return await this.generarMantenimiento(
          createDto,
          user,
          response,
          _transact,
        );
      } catch (error) {
        throw error;
      }
    };

    const response = await executeTransaction<PatchAlquilerDevolverResponse>(
      execute,
      manage,
      this._entityManager,
    );
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso modificado' : 'Error al crear';
    return responseDefault(data, message, success, HttpStatus.OK, {
      limit: 1,
      total: 1,
    });
  }

  async generarMantenimiento(
    createDto: PatchAlquilerDevolverBody,
    user: IUserJWT,
    alquilerDetalle: PatchAlquilerDetalleUpdateResponse,
    manage?: ClientManager,
  ): Promise<PatchAlquilerDevolverResponse> {
    const execute = async (_transact: ClientManager) => {
      try {
        if (createDto.cantidad_retornada < alquilerDetalle.cantidad) {
          const mantenimiento = await this._mantenimientosService.create(
            {
              cantidad: alquilerDetalle.cantidad - createDto.cantidad_retornada,
              fk_equipo_id: alquilerDetalle.fk_equipo_id,
              fk_alquiler_detalle_id: alquilerDetalle.id,
            },
            user,
            _transact,
          );
        } else {
          await this._repositoryService.update(
            { p_estado_alquiler_id: 3, fecha_devolucion: new Date() }, //DEVUELTO_TOTAL
            alquilerDetalle.fk_alquiler_id,
            _transact,
          );
        }
        return new PatchAlquilerDevolverResponse(alquilerDetalle);
      } catch (error) {
        throw error;
      }
    };

    const response = await executeTransaction<PatchAlquilerDevolverResponse>(
      execute,
      manage,
      this._entityManager,
    );
    return response;
  }

  async alquilar(
    createDto: PostAlquilerAlquilarBody,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PostAlquilerAlquilarResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        let sub_total = 0;
        const validarEquiposPromise: Promise<IEquipoAlquiler>[] =
          createDto.equipos_alquiler.map(
            async (item: IEquipoAlquiler): Promise<IEquipoAlquiler> => {
              // Validar existencia/disponibilidad equipo
              const equipoItem = await this.validarEquipoDisponible(item, user);
              await this._equiposService.update(
                {
                  stock_disponible: equipoItem.stock_disponible - item.cantidad,
                },
                item.equipo_id,
                user,
                _transact,
              );
              sub_total += equipoItem.precio * item.cantidad;
              return { ...item, equipo_precio: equipoItem.precio };
            },
          );

        const equiposAlquiler = await Promise.all(validarEquiposPromise);

        const response = await this.create(
          {
            fecha_devolucion: createDto.fecha_devolucion,
            fk_persona_id: user.id,
            sub_total: sub_total,
          },
          user,
          _transact,
        );

        const newAlquilerDetallePromises = equiposAlquiler.map(
          (item: IEquipoAlquiler) =>
            this._alquilerDetalleService.create(
              {
                fk_alquiler_id: response.data.id,
                fk_equipo_id: item.equipo_id,
                precio: item.equipo_precio,
                cantidad: item.cantidad,
              },
              user,
              _transact,
            ),
        );
        await Promise.all(newAlquilerDetallePromises);
        return response;
      } catch (error) {
        throw error;
      }
    };

    const { data: response, meta } = await executeTransaction<
      IResponsePagination<PostAlquilerAlquilarResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso creado' : 'Error al crear';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  private async validadUnico(
    updateDto: Partial<IAlquilerDto>,
    isCreate = false,
    dataOld?: Partial<ClientRepository>,
  ): Promise<void> {
    // const {  } = updateDto;
    // if (!fk_alquiler_id && !fk_equipo_id) return;

    const hasChangesOldData =
      !dataOld ||
      Object.keys(updateDto).some(
        (key) =>
          JSON.stringify(updateDto[key]) !== JSON.stringify(dataOld[key]),
      );

    if (!hasChangesOldData && !isCreate) return;

    // const data = await this.findOneCustom({
    //   fk_alquiler_id,
    //   fk_equipo_id,
    //   estado: true,
    // });
    // if (data) throw new ConflictException('Recurso ya existe');
  }

  private async validarEquipoDisponible(item: IEquipoAlquiler, user: IUserJWT) {
    const { data: equipoItem } = await this._equiposService.findOne(
      item.equipo_id,
      user,
    );
    const equipoDisponible = equipoItem.stock_disponible < item.cantidad;
    if (equipoDisponible) {
      throw new BadRequestException(
        `Stock insuficiente para ${equipoItem.nombre}. Disponible: ${equipoItem.stock_disponible}, Solicitado: ${item.cantidad}`,
      );
    }
    return equipoItem;
  }
}
