import { ConflictException, HttpStatus, Injectable } from '@nestjs/common';
import {
  executeTransaction,
  IResponseDefault,
  IResponsePagination,
  responseDefault,
} from 'src/common/functions/response-default.function';
import { equipos, Prisma, PrismaClient } from 'generated/prisma';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { EquiposRepositoryService } from '../repositories/equipos.repository.service';
import {
  DeleteEquipoRemoveResponse,
  GetEquipoFindAllQuery,
  GetEquipoFindAllResponse,
  GetEquipoFindOneQuery,
  GetEquipoFindOneResponse,
  PatchEquipoToggleResponse,
  PatchEquipoUpdateBody,
  PatchEquipoUpdateResponse,
  PostEquipoCreateBody,
  PostEquipoCreateResponse,
} from '../dtos';
import { IEquipoDto } from '../interfaces';
import { CategoriasService } from '../../categorias/services/categorias.service';
import { FileUploadService } from 'src/helper/services/file-upload.service';

type ClientManager = PrismaClient;
type ClientRepository = equipos;
type ClienteWhereRepository = Prisma.equiposWhereInput;
type ClienteSelectRepository = Prisma.equiposSelect;
type ClienteOrderRepository = Prisma.equiposOrderByWithRelationInput[];

@Injectable()
export class EquiposService {
  private ownerName = EquiposService.name;
  private _entityManager = new PrismaClient();
  constructor(
    // private readonly _logger: LoggerCustomService,
    private readonly _repositoryService: EquiposRepositoryService,
    private readonly _fileUploadService: FileUploadService,
    private readonly _categoriasService: CategoriasService,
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
    //   message: `Datos de equipos - custom - response`,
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
    createDto: PostEquipoCreateBody,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PostEquipoCreateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        createDto.fk_persona_id ||= user.id;
        const categoria = await this._categoriasService.findOne(
          createDto.fk_categoria_id,
          user,
          {},
        );
        createDto.nombre = createDto.nombre.toUpperCase();
        await this.validadUnico(createDto, true);
        if (createDto.file_file) {
          createDto.file = this._fileUploadService.saveFile(
            createDto.file_file,
          );
          delete createDto.file_file;
        }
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
      IResponsePagination<PostEquipoCreateResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso creado' : 'Error al crear';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async findAll(
    user: IUserJWT,
    extraFieldDto: GetEquipoFindAllQuery,
  ): Promise<IResponseDefault<GetEquipoFindAllResponse[]>> {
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
    extraFieldDto?: GetEquipoFindOneQuery,
  ): Promise<IResponseDefault<GetEquipoFindOneResponse>> {
    const { data: response, meta } = await this._repositoryService.findOne(id, {
      ...extraFieldDto,
    });
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso encontrado' : 'Recurso no existe';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  async update(
    updateDto: PatchEquipoUpdateBody,
    id: number,
    user: IUserJWT,
    manage?: ClientManager,
  ): Promise<IResponseDefault<PatchEquipoUpdateResponse>> {
    const execute = async (_transact: ClientManager) => {
      try {
        if (updateDto.fk_categoria_id !== undefined) {
          const categoria = await this._categoriasService.findOne(
            updateDto.fk_categoria_id,
            user,
            {},
          );
        }
        const dataOld = await this.findOne(id, user, {});
        await this.validadUnico(updateDto, false, {
          ...dataOld.data,
          precio: Prisma.Decimal(dataOld.data.precio),
        });
        if (updateDto.file_file) {
          updateDto.file = this._fileUploadService.saveFile(
            updateDto.file_file,
          );
          delete updateDto.file_file;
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
      IResponsePagination<PatchEquipoUpdateResponse>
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
  ): Promise<IResponseDefault<PatchEquipoToggleResponse>> {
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
      IResponsePagination<PatchEquipoToggleResponse>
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
  ): Promise<IResponseDefault<DeleteEquipoRemoveResponse>> {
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
      IResponsePagination<DeleteEquipoRemoveResponse>
    >(execute, manage, this._entityManager);
    const data = response;
    const success = !!data;
    const message = success ? 'Recurso eliminado' : 'Error al eliminar';
    return responseDefault(data, message, success, HttpStatus.OK, meta);
  }

  private async validadUnico(
    updateDto: Partial<IEquipoDto>,
    isCreate = false,
    dataOld?: Partial<ClientRepository>,
  ): Promise<void> {
    const { nombre, fk_categoria_id } = updateDto;
    if (!nombre && !fk_categoria_id) return;

    const hasChangesOldData =
      !dataOld ||
      Object.keys(updateDto).some(
        (key) =>
          JSON.stringify(updateDto[key]) !== JSON.stringify(dataOld[key]),
      );

    if (!hasChangesOldData && !isCreate) return;

    const data = await this.findOneCustom({
      nombre: {
        equals: nombre.toUpperCase(),
        mode: 'insensitive',
      },
      fk_categoria_id,
      estado: true,
    });
    if (data) throw new ConflictException('Recurso ya existe');
  }
}
