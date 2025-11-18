import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { alquileres, Prisma, PrismaClient } from 'generated/prisma';
import { DefaultArgs } from 'generated/prisma/runtime/library';
import {
  IResponsePagination,
  paginationResponse,
} from 'src/common/functions/response-default.function';
import { ExpansionService } from 'src/helper/services/expansion.service';
import {
  IAlquilerDetallesEntity,
  IAlquilerEntity,
  IAlquilerEspecificacionEntity,
  IAlquilerTable,
  IAlquilerTableUpdate,
} from '../interfaces';
import {
  DeleteAlquilerRemoveResponse,
  GetAlquilerFindAllQuery,
  GetAlquilerFindAllResponse,
  GetAlquilerFindOneQuery,
  GetAlquilerFindOneResponse,
  PatchAlquilerUpdateResponse,
  PostAlquilerCreateResponse,
} from '../dtos';

type ClientEntity = Prisma.alquileresDelegate<
  DefaultArgs,
  Prisma.PrismaClientOptions
>;
type ClientManager = PrismaClient;

type ClientRepository = alquileres;
type ClientWhereRepository = Prisma.alquileresWhereInput;
type ClientSelectRepository = Prisma.alquileresSelect;
type ClientOrderRepository = Prisma.alquileresOrderByWithRelationInput[];
type ClientUpdateManyRepository = Prisma.XOR<
  Prisma.alquileresUpdateManyMutationInput,
  Prisma.alquileresUncheckedUpdateManyInput
>;
type ClientFindManyRepository = Prisma.alquileresFindManyArgs;
type TClientRepository = IAlquilerEntity;

@Injectable()
export class AlquileresRepositoryService {
  private readonly entityName = AlquileresRepositoryService.name;
  private getPrismaEntity(manage?: ClientManager): ClientEntity {
    return manage ? manage.alquileres : this._prismaService.alquileres;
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
    this._expansionService.registerHandler<
      TClientRepository,
      TClientRepository['detalles']
    >(this.entityName, 'detalles', this.detallesExpand.bind(this));
  }

  async create(
    createDto: IAlquilerTable,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PostAlquilerCreateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.create({
        data: createDto,
      });
      return paginationResponse<PostAlquilerCreateResponse>(
        new PostAlquilerCreateResponse({ id: newData.id }),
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
    extraFieldDto: GetAlquilerFindAllQuery,
  ): Promise<IResponsePagination<GetAlquilerFindAllResponse[]>> {
    const {
      limit,
      page,
      offset,
      activo,
      fk_persona_id,
      p_estado_alquiler_id,
      fecha_fin,
      fecha_inicio,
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
      ...(fk_persona_id !== undefined && { fk_persona_id }),
      ...(p_estado_alquiler_id !== undefined && { p_estado_alquiler_id }),
      ...(fecha_fin !== undefined &&
        fecha_inicio !== undefined && {
          fecha_devolucion: {
            gte: new Date(fecha_inicio),
            lte: new Date(fecha_fin),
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
      (item) => new GetAlquilerFindAllResponse(item),
    );
    return paginationResponse<GetAlquilerFindAllResponse[]>(
      data,
      totalEntities,
      limit,
      page,
      offset,
    );
  }

  async findOne(
    id: number,
    extraFieldDto?: GetAlquilerFindOneQuery,
  ): Promise<IResponsePagination<GetAlquilerFindOneResponse>> {
    const {
      activo,
      fk_persona_id,
      p_estado_alquiler_id,
      expandRepo = [],
    } = extraFieldDto || {};
    const whereInput: ClientWhereRepository = {
      id,
      estado: true,
      ...(activo !== undefined && { activo }),
      ...(fk_persona_id !== undefined && { fk_persona_id }),
      ...(p_estado_alquiler_id !== undefined && { p_estado_alquiler_id }),
    };
    const response: ClientRepository = await this.getPrismaEntity().findFirst({
      where: whereInput,
    });
    if (!response) throw new NotFoundException('Recurso no encontrado');
    const [responseModified] = await this._expansionService.apply<
      ClientRepository,
      TClientRepository
    >(this.entityName, [response], expandRepo || []);
    return paginationResponse<GetAlquilerFindOneResponse>(
      new GetAlquilerFindOneResponse(responseModified),
      1,
      1,
      undefined,
      undefined,
    );
  }

  async update(
    updateDto: IAlquilerTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PatchAlquilerUpdateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { ...updateDto },
      });
      return paginationResponse<PatchAlquilerUpdateResponse>(
        new PatchAlquilerUpdateResponse({
          ...newData,
          sub_total: Number(newData.sub_total),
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
    removeDto: IAlquilerTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<DeleteAlquilerRemoveResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { estado: false, ...removeDto },
      });
      return paginationResponse<DeleteAlquilerRemoveResponse>(
        new DeleteAlquilerRemoveResponse({
          ...newData,
          sub_total: Number(newData.sub_total),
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
    const dataResponse: IAlquilerEspecificacionEntity[] = await this
      ._prismaService.$queryRaw(Prisma.sql`
            select 
              trim(concat(per.nombre,' ',per.apellido_paterno,' ',per.apellido_materno)) as persona_name,
              per.numero_documento as persona_documento,
              CASE 
                WHEN aq.p_estado_alquiler_id = 1 THEN 'REGISTRADO'
                WHEN aq.p_estado_alquiler_id = 2 THEN 'DEVOLUCION PARCIAL'  
                ELSE 'FINALIZADO'
              END as estado_alquiler
            from alquiler.alquileres aq
            inner join personal.personas per
              on per.id = aq.fk_persona_id
                and per.estado = true
            where aq.id = ${item.id}
              and aq.estado = true
        `);

    return dataResponse?.[0] || null;
  }

  private async detallesExpand(
    item: TClientRepository,
  ): Promise<TClientRepository['detalles']> {
    const dataResponse: IAlquilerDetallesEntity[] = await this._prismaService
      .$queryRaw(Prisma.sql`
            select 
              aqd.*,
              eq.nombre as equipo,
              cat.nombre as categoria
            from alquiler.alquileres aq
            inner join alquiler.alquiler_detalle aqd
              on aqd.fk_alquiler_id = aq.id
                and aqd.estado = true
            inner join punto.equipos eq
              on eq.id = aqd.fk_equipo_id
                and eq.estado = true
            inner join punto.categorias cat
              on cat.id = eq.fk_categoria_id
                and cat.estado = true
            where aq.id = ${item.id}
              and aq.estado = true
        `);

    return dataResponse || [];
  }
}
