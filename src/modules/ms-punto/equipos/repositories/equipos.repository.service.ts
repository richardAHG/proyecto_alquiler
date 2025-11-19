import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { equipos, Prisma, PrismaClient } from 'generated/prisma';
import { DefaultArgs } from 'generated/prisma/runtime/library';
import {
  IResponsePagination,
  paginationResponse,
} from 'src/common/functions/response-default.function';
import { ExpansionService } from 'src/helper/services/expansion.service';
import {
  IEquipoDetalleEntity,
  IEquipoEntity,
  IEquipoTable,
  IEquipoTableUpdate,
} from '../interfaces';
import {
  DeleteEquipoRemoveResponse,
  GetEquipoFindAllQuery,
  GetEquipoFindAllResponse,
  GetEquipoFindOneQuery,
  GetEquipoFindOneResponse,
  PatchEquipoUpdateResponse,
  PostEquipoCreateResponse,
} from '../dtos';

type ClientEntity = Prisma.equiposDelegate<
  DefaultArgs,
  Prisma.PrismaClientOptions
>;
type ClientManager = PrismaClient;

type ClientRepository = equipos;
type ClientWhereRepository = Prisma.equiposWhereInput;
type ClientSelectRepository = Prisma.equiposSelect;
type ClientOrderRepository = Prisma.equiposOrderByWithRelationInput[];
type ClientUpdateManyRepository = Prisma.XOR<
  Prisma.equiposUpdateManyMutationInput,
  Prisma.equiposUncheckedUpdateManyInput
>;
type ClientFindManyRepository = Prisma.equiposFindManyArgs;
type TClientRepository = IEquipoEntity;

@Injectable()
export class EquiposRepositoryService {
  private readonly entityName = EquiposRepositoryService.name;
  private getPrismaEntity(manage?: ClientManager): ClientEntity {
    return manage ? manage.equipos : this._prismaService.equipos;
  }

  constructor(
    private readonly _expansionService: ExpansionService,
    private readonly _prismaService: PrismaService,
  ) {
    this.registerHandlers();
  }

  private registerHandlers() {
    this._expansionService.registerHandler<
      TClientRepository,
      TClientRepository['detalle']
    >(
      this.entityName,
      'detalle',
      this.detalleExpand.bind(this),
    );
  }

  async create(
    createDto: IEquipoTable,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PostEquipoCreateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.create({
        data: createDto,
      });
      return paginationResponse<PostEquipoCreateResponse>(
        new PostEquipoCreateResponse({ id: newData.id }),
        1,
        1,
        undefined,
        undefined,
      );
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException();
    }
  }

  async findAll(
    extraFieldDto: GetEquipoFindAllQuery,
  ): Promise<IResponsePagination<GetEquipoFindAllResponse[]>> {
    const {
      limit,
      page,
      offset,
      activo,
      fk_persona_id,
      fk_categoria_id,
      nombre,
      expandRepo = [],
    } = extraFieldDto || {};
    // if (page !== undefined && offset !== undefined) {
    //   throw new BadRequestException(
    //     'No se puede usar page y offset simultáneamente',
    //   );
    // }
    const usePagination = page !== undefined || offset !== undefined;
    const whereInput: ClientWhereRepository = {
      estado: true,
      ...(activo !== undefined && { activo }),
      ...(fk_persona_id !== undefined && { fk_persona_id }),
      ...(fk_categoria_id !== undefined && { fk_categoria_id }),
      ...(nombre !== undefined && {
        nombre: {
          contains: nombre,
          mode: 'insensitive',
        },
      }),
    };
    const orderInput: ClientOrderRepository = [{ id: 'asc' }];
    const findManyBodyCustom: ClientFindManyRepository = {
      where: whereInput,
      orderBy: orderInput,
    };
    if (usePagination) {
      const skip = page !== undefined ? (page - 1) * limit : offset;
      findManyBodyCustom.take = limit;
      findManyBodyCustom.skip = skip;
    }
    const client = this.getPrismaEntity();
    const [totalEntities, response] = await Promise.all([
      client.count({ where: whereInput }),
      client.findMany({ ...findManyBodyCustom }),
    ]);
    const responseModified = await this._expansionService.apply<
      ClientRepository,
      TClientRepository
    >(this.entityName, response, expandRepo || []);
    const data = responseModified.map(
      (item) => new GetEquipoFindAllResponse(item),
    );
    return paginationResponse<GetEquipoFindAllResponse[]>(
      data,
      totalEntities,
      limit,
      page,
      offset,
    );
  }

  async findOne(
    id: number,
    extraFieldDto?: GetEquipoFindOneQuery,
  ): Promise<IResponsePagination<GetEquipoFindOneResponse>> {
    const {
      activo,
      fk_persona_id,
      fk_categoria_id,
      nombre,
      expandRepo = [],
    } = extraFieldDto || {};
    const whereInput: ClientWhereRepository = {
      id,
      estado: true,
      ...(activo !== undefined && { activo }),
      ...(fk_persona_id !== undefined && { fk_persona_id }),
      ...(fk_categoria_id !== undefined && { fk_categoria_id }),
      ...(nombre !== undefined && {
        nombre: {
          contains: nombre,
          mode: 'insensitive',
        },
      }),
    };
    const response: ClientRepository = await this.getPrismaEntity().findFirst({
      where: whereInput,
    });
    if (!response) throw new NotFoundException('Recurso no encontrado');
    const [responseModified] = await this._expansionService.apply<
      ClientRepository,
      TClientRepository
    >(this.entityName, [response], expandRepo || []);
    return paginationResponse<GetEquipoFindOneResponse>(
      new GetEquipoFindOneResponse(responseModified),
      1,
      1,
      undefined,
      undefined,
    );
  }

  async update(
    updateDto: IEquipoTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PatchEquipoUpdateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { ...updateDto },
      });
      return paginationResponse<PatchEquipoUpdateResponse>(
        new PatchEquipoUpdateResponse({
          ...newData,
          precio: Number(newData.precio),
        }),
        1,
        1,
        undefined,
        undefined,
      );
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException();
    }
  }

  async remove(
    removeDto: IEquipoTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<DeleteEquipoRemoveResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { estado: false, ...removeDto },
      });
      return paginationResponse<DeleteEquipoRemoveResponse>(
        new DeleteEquipoRemoveResponse({
          ...newData,
          precio: Number(newData.precio),
        }),
        1,
        1,
        undefined,
        undefined,
      );
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException();
    }
  }

  async findOneCustom(
    where: ClientWhereRepository,
    select?: ClientSelectRepository,
    orderBy?: ClientOrderRepository,
  ): Promise<ClientRepository> {
    const data = await this.getPrismaEntity().findFirst({
      where,
      select,
      orderBy,
    });
    return data;
  }

  async findManyCustom(
    where: ClientWhereRepository,
    select?: ClientSelectRepository,
    orderBy?: ClientOrderRepository,
    skip?: number,
    take?: number,
  ): Promise<ClientRepository[]> {
    const data = await this.getPrismaEntity().findMany({
      where,
      select,
      orderBy,
      skip, // Opcional: para paginación
      take, // Opcional: para paginación
    });
    return data;
  }

  async updateManyCustom(
    dataLoad: ClientUpdateManyRepository,
    where?: ClientWhereRepository,
    manage?: ClientManager,
  ): Promise<{ count: number }> {
    try {
      const newData = await this.getPrismaEntity(manage).updateMany({
        where,
        data: dataLoad,
      });
      return newData;
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException();
    }
  }

  private async detalleExpand(
    item: TClientRepository,
  ): Promise<TClientRepository['detalle']> {
    const dataResponse: IEquipoDetalleEntity[] = await this._prismaService
      .$queryRaw(Prisma.sql`
            select 
              cat.nombre as categoria,
              nr.nro_reservas_total::integer as nro_reservas_total
            from punto.equipos eq
            inner join punto.categorias cat
              on cat.id = eq.fk_categoria_id
                and cat.estado = true
            left join(
              select ad.fk_equipo_id, count(ad.id) as nro_reservas_total
              from alquiler.alquiler_detalle ad
              inner join alquiler.alquileres aq
                on aq.id = ad.fk_alquiler_id
                  and aq.estado = true
                  and aq.p_estado_alquiler_id in (1,2)
              where ad.estado = true
              group by ad.fk_equipo_id
            ) as nr on nr.fk_equipo_id = eq.id
            where eq.id = ${item.id}
              and eq.estado = true
        `);

    return dataResponse?.[0] || null;
  }
}
