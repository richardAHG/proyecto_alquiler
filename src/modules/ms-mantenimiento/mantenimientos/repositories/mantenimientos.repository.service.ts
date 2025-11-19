import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { mantenimientos, Prisma, PrismaClient } from 'generated/prisma';
import { DefaultArgs } from 'generated/prisma/runtime/library';
import {
  IResponsePagination,
  paginationResponse,
} from 'src/common/functions/response-default.function';
import { ExpansionService } from 'src/helper/services/expansion.service';
import {
  IMantenimientoEntity,
  IMantenimientoEspecificacionEntity,
  IMantenimientoTable,
  IMantenimientoTableUpdate,
} from '../interfaces';
import {
  DeleteMantenimientoRemoveResponse,
  GetMantenimientoFindAllQuery,
  GetMantenimientoFindAllResponse,
  GetMantenimientoFindOneQuery,
  GetMantenimientoFindOneResponse,
  PatchMantenimientoUpdateResponse,
  PostMantenimientoCreateResponse,
} from '../dtos';

type ClientEntity = Prisma.mantenimientosDelegate<
  DefaultArgs,
  Prisma.PrismaClientOptions
>;
type ClientManager = PrismaClient;

type ClientRepository = mantenimientos;
type ClientWhereRepository = Prisma.mantenimientosWhereInput;
type ClientSelectRepository = Prisma.mantenimientosSelect;
type ClientOrderRepository = Prisma.mantenimientosOrderByWithRelationInput[];
type ClientUpdateManyRepository = Prisma.XOR<
  Prisma.mantenimientosUpdateManyMutationInput,
  Prisma.mantenimientosUncheckedUpdateManyInput
>;
type ClientFindManyRepository = Prisma.mantenimientosFindManyArgs;
type TClientRepository = IMantenimientoEntity;

@Injectable()
export class MantenimientosRepositoryService {
  private readonly entityName = MantenimientosRepositoryService.name;
  private getPrismaEntity(manage?: ClientManager): ClientEntity {
    return manage ? manage.mantenimientos : this._prismaService.mantenimientos;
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
    createDto: IMantenimientoTable,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PostMantenimientoCreateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.create({
        data: createDto,
      });
      return paginationResponse<PostMantenimientoCreateResponse>(
        new PostMantenimientoCreateResponse({ id: newData.id }),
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
    extraFieldDto: GetMantenimientoFindAllQuery,
  ): Promise<IResponsePagination<GetMantenimientoFindAllResponse[]>> {
    const {
      limit,
      page,
      offset,
      activo,
      fk_equipo_id,
      p_estado_mantenimiento_id,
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
      ...(fk_equipo_id !== undefined && { fk_equipo_id }),
      ...(p_estado_mantenimiento_id !== undefined && {
        p_estado_mantenimiento_id,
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
      (item) => new GetMantenimientoFindAllResponse(item),
    );
    return paginationResponse<GetMantenimientoFindAllResponse[]>(
      data,
      totalEntities,
      limit,
      page,
      offset,
    );
  }

  async findOne(
    id: number,
    extraFieldDto?: GetMantenimientoFindOneQuery,
  ): Promise<IResponsePagination<GetMantenimientoFindOneResponse>> {
    const {
      activo,
      fk_equipo_id,
      p_estado_mantenimiento_id,
      expandRepo = [],
    } = extraFieldDto || {};
    const whereInput: ClientWhereRepository = {
      id,
      estado: true,
      ...(activo !== undefined && { activo }),
      ...(fk_equipo_id !== undefined && { fk_equipo_id }),
      ...(p_estado_mantenimiento_id !== undefined && {
        p_estado_mantenimiento_id,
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
    return paginationResponse<GetMantenimientoFindOneResponse>(
      new GetMantenimientoFindOneResponse(responseModified),
      1,
      1,
      undefined,
      undefined,
    );
  }

  async update(
    updateDto: IMantenimientoTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PatchMantenimientoUpdateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { ...updateDto },
      });
      return paginationResponse<PatchMantenimientoUpdateResponse>(
        new PatchMantenimientoUpdateResponse(newData),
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
    removeDto: IMantenimientoTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<DeleteMantenimientoRemoveResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { estado: false, ...removeDto },
      });
      return paginationResponse<DeleteMantenimientoRemoveResponse>(
        new DeleteMantenimientoRemoveResponse(newData),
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
    const dataResponse: IMantenimientoEspecificacionEntity[] = await this
      ._prismaService.$queryRaw(Prisma.sql`
        select
          trim(concat(per.nombre,' ',per.apellido_paterno,' ',per.apellido_materno)) as responsable_name,
          per.numero_documento as responsable_documento,
          (man.cantidad * eq.precio) as perdida,
          eq.nombre as equipo,
          cat.nombre as categoria,
          CASE 
            WHEN man.p_estado_mantenimiento_id = 1 THEN 'SIN RESOLVER'
            ELSE 'RESUELTO'
          END as estado_alquiler
        from mantenimiento.mantenimientos man
        inner join personal.personas per
          on per.id = man.creado_por
            and per.estado = true
        inner join punto.equipos eq
          on eq.id = man.fk_equipo_id
            and eq.estado = true
        inner join punto.categorias cat
          on cat.id = eq.fk_categoria_id
            and cat.estado = true
        where man.id = ${item.id}
          and man.estado = true
    `);

    return dataResponse?.[0] || null;
  }
}
