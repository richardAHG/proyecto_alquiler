import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { alquiler_detalle, Prisma, PrismaClient } from 'generated/prisma';
import { DefaultArgs } from 'generated/prisma/runtime/library';
import {
  IResponsePagination,
  paginationResponse,
} from 'src/common/functions/response-default.function';
import { ExpansionService } from 'src/helper/services/expansion.service';
import {
  IAlquilerDetalleEntity,
  IAlquilerDetalleEspecificacionEntity,
  IAlquilerDetalleTable,
  IAlquilerDetalleTableUpdate,
} from '../interfaces';
import {
  DeleteAlquilerDetalleRemoveResponse,
  GetAlquilerDetalleFindAllQuery,
  GetAlquilerDetalleFindAllResponse,
  GetAlquilerDetalleFindOneQuery,
  GetAlquilerDetalleFindOneResponse,
  PatchAlquilerDetalleUpdateResponse,
  PostAlquilerDetalleCreateResponse,
} from '../dtos';

type ClientEntity = Prisma.alquiler_detalleDelegate<
  DefaultArgs,
  Prisma.PrismaClientOptions
>;
type ClientManager = PrismaClient;

type ClientRepository = alquiler_detalle;
type ClientWhereRepository = Prisma.alquiler_detalleWhereInput;
type ClientSelectRepository = Prisma.alquiler_detalleSelect;
type ClientOrderRepository = Prisma.alquiler_detalleOrderByWithRelationInput[];
type ClientUpdateManyRepository = Prisma.XOR<
  Prisma.alquiler_detalleUpdateManyMutationInput,
  Prisma.alquiler_detalleUncheckedUpdateManyInput
>;
type ClientFindManyRepository = Prisma.alquiler_detalleFindManyArgs;
type TClientRepository = IAlquilerDetalleEntity;

@Injectable()
export class AlquilerDetalleRepositoryService {
  private readonly entityName = AlquilerDetalleRepositoryService.name;
  private getPrismaEntity(manage?: ClientManager): ClientEntity {
    return manage
      ? manage.alquiler_detalle
      : this._prismaService.alquiler_detalle;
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
      TClientRepository['especificacion']
    >(this.entityName, 'especificacion', this.especificacionExpand.bind(this));
  }

  async create(
    createDto: IAlquilerDetalleTable,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PostAlquilerDetalleCreateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.create({
        data: createDto,
      });
      return paginationResponse<PostAlquilerDetalleCreateResponse>(
        new PostAlquilerDetalleCreateResponse({ id: newData.id }),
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
    extraFieldDto: GetAlquilerDetalleFindAllQuery,
  ): Promise<IResponsePagination<GetAlquilerDetalleFindAllResponse[]>> {
    const {
      limit,
      page,
      offset,
      activo,
      fk_alquiler_id,
      fk_equipo_id,
      expandRepo = [],
    } = extraFieldDto || {};
    if (page !== undefined && offset !== undefined) {
      throw new BadRequestException(
        'No se puede usar page y offset simultáneamente',
      );
    }
    const usePagination = page !== undefined || offset !== undefined;
    const whereInput: ClientWhereRepository = {
      estado: true,
      ...(activo !== undefined && { activo }),
      ...(fk_alquiler_id !== undefined && { fk_alquiler_id }),
      ...(fk_equipo_id !== undefined && { fk_equipo_id }),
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
      (item) => new GetAlquilerDetalleFindAllResponse(item),
    );
    return paginationResponse<GetAlquilerDetalleFindAllResponse[]>(
      data,
      totalEntities,
      limit,
      page,
      offset,
    );
  }

  async findOne(
    id: number,
    extraFieldDto?: GetAlquilerDetalleFindOneQuery,
  ): Promise<IResponsePagination<GetAlquilerDetalleFindOneResponse>> {
    const {
      activo,
      fk_alquiler_id,
      fk_equipo_id,
      expandRepo = [],
    } = extraFieldDto || {};
    const whereInput: ClientWhereRepository = {
      id,
      estado: true,
      ...(activo !== undefined && { activo }),
      ...(fk_alquiler_id !== undefined && { fk_alquiler_id }),
      ...(fk_equipo_id !== undefined && { fk_equipo_id }),
    };
    const response: ClientRepository = await this.getPrismaEntity().findFirst({
      where: whereInput,
    });
    if (!response) throw new NotFoundException('Recurso no encontrado');
    const [responseModified] = await this._expansionService.apply<
      ClientRepository,
      TClientRepository
    >(this.entityName, [response], expandRepo || []);
    return paginationResponse<GetAlquilerDetalleFindOneResponse>(
      new GetAlquilerDetalleFindOneResponse(responseModified),
      1,
      1,
      undefined,
      undefined,
    );
  }

  async update(
    updateDto: IAlquilerDetalleTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PatchAlquilerDetalleUpdateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { ...updateDto },
      });
      return paginationResponse<PatchAlquilerDetalleUpdateResponse>(
        new PatchAlquilerDetalleUpdateResponse({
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
    removeDto: IAlquilerDetalleTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<DeleteAlquilerDetalleRemoveResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { estado: false, ...removeDto },
      });
      return paginationResponse<DeleteAlquilerDetalleRemoveResponse>(
        new DeleteAlquilerDetalleRemoveResponse({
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

  private async especificacionExpand(
    item: TClientRepository,
  ): Promise<TClientRepository['especificacion']> {
    const dataResponse: IAlquilerDetalleEspecificacionEntity[] = await this
      ._prismaService.$queryRaw(Prisma.sql`
        select 
          (aqd.precio * aqd.cantidad) as sub_total,
          trim(concat(per.nombre,' ',per.apellido_paterno,' ',per.apellido_materno)) as persona_name,
          per.numero_documento as persona_documento,
          CASE 
            WHEN aq.p_estado_alquiler_id = 1 THEN 'REGISTRADO'
            WHEN aq.p_estado_alquiler_id = 2 THEN 'DEVOLUCION PARCIAL'  
            ELSE 'FINALIZADO'
          END as estado_alquiler,
          eq.nombre as equipo,
          cat.nombre as categoria
        from alquiler.alquiler_detalle aqd
        inner join alquiler.alquileres aq
          on aq.id = aqd.fk_alquiler_id
            and aq.estado = true
        inner join personal.personas per
          on per.id = aq.fk_persona_id
            and per.estado = true
        inner join punto.equipos eq
          on eq.id = aqd.fk_equipo_id
            and eq.estado = true
        inner join punto.categorias cat
          on cat.id = eq.fk_categoria_id
            and cat.estado = true
        where aqd.id = ${item.id}
          and aqd.estado = true
    `);

    return dataResponse?.[0] || null;
  }
}
