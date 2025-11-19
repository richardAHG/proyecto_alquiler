import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { roles, Prisma, PrismaClient } from 'generated/prisma';
import { DefaultArgs } from 'generated/prisma/runtime/library';
import {
  IResponsePagination,
  paginationResponse,
} from 'src/common/functions/response-default.function';
import { ExpansionService } from 'src/helper/services/expansion.service';
import {
  IRolEntity,
  IRolPersonasReservasEntity,
  IRolTable,
  IRolTableUpdate,
} from '../interfaces';
import {
  DeleteRolRemoveResponse,
  GetRolFindAllQuery,
  GetRolFindAllResponse,
  GetRolFindOneQuery,
  GetRolFindOneResponse,
  PatchRolUpdateResponse,
  PostRolCreateResponse,
} from '../dtos';

type ClientEntity = Prisma.rolesDelegate<
  DefaultArgs,
  Prisma.PrismaClientOptions
>;
type ClientManager = PrismaClient;

type ClientRepository = roles;
type ClientWhereRepository = Prisma.rolesWhereInput;
type ClientSelectRepository = Prisma.rolesSelect;
type ClientOrderRepository = Prisma.rolesOrderByWithRelationInput[];
type ClientUpdateManyRepository = Prisma.XOR<
  Prisma.rolesUpdateManyMutationInput,
  Prisma.rolesUncheckedUpdateManyInput
>;
type ClientFindManyRepository = Prisma.rolesFindManyArgs;
type TClientRepository = IRolEntity;

@Injectable()
export class RolesRepositoryService {
  private readonly entityName = RolesRepositoryService.name;
  private getPrismaEntity(manage?: ClientManager): ClientEntity {
    return manage ? manage.roles : this._prismaService.roles;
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
      TClientRepository['personas_reservas']
    >(
      this.entityName,
      'personas_reservas',
      this.personas_reservasExpand.bind(this),
    );
  }

  async create(
    createDto: IRolTable,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PostRolCreateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.create({
        data: createDto,
      });
      return paginationResponse<PostRolCreateResponse>(
        new PostRolCreateResponse({ id: newData.id }),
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
    extraFieldDto: GetRolFindAllQuery,
  ): Promise<IResponsePagination<GetRolFindAllResponse[]>> {
    const {
      limit,
      page,
      offset,
      activo,
      fk_persona_id,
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
      (item) => new GetRolFindAllResponse(item),
    );
    return paginationResponse<GetRolFindAllResponse[]>(
      data,
      totalEntities,
      limit,
      page,
      offset,
    );
  }

  async findOne(
    id: number,
    extraFieldDto?: GetRolFindOneQuery,
  ): Promise<IResponsePagination<GetRolFindOneResponse>> {
    const { activo, expandRepo = [] } = extraFieldDto || {};
    const whereInput: ClientWhereRepository = {
      id,
      estado: true,
      ...(activo !== undefined && { activo }),
    };
    const response: ClientRepository = await this.getPrismaEntity().findFirst({
      where: whereInput,
    });
    if (!response) throw new NotFoundException('Recurso no encontrado');
    const [responseModified] = await this._expansionService.apply<
      ClientRepository,
      TClientRepository
    >(this.entityName, [response], expandRepo || []);
    return paginationResponse<GetRolFindOneResponse>(
      new GetRolFindOneResponse(responseModified),
      1,
      1,
      undefined,
      undefined,
    );
  }

  async update(
    updateDto: IRolTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PatchRolUpdateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { ...updateDto },
      });
      return paginationResponse<PatchRolUpdateResponse>(
        new PatchRolUpdateResponse(newData),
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
    removeDto: IRolTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<DeleteRolRemoveResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { estado: false, ...removeDto },
      });
      return paginationResponse<DeleteRolRemoveResponse>(
        new DeleteRolRemoveResponse(newData),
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

  private async personas_reservasExpand(
    item: TClientRepository,
  ): Promise<TClientRepository['personas_reservas']> {
    const dataResponse: IRolPersonasReservasEntity[] = await this._prismaService
      .$queryRaw(Prisma.sql`
        select 
          per.nombre,
          per.correo,
          tmc.nro_reservas::integer as nro_reservas
        from auth.roles r
        inner join auth.persona_rol pr
          on pr.fk_rol_id = r.id
            and pr.activo = true
            and pr.estado = true
        inner join personal.personas per
          on per.id = pr.fk_persona_id
            and per.estado = true
        LEFT JOIN (
          SELECT fk_persona_id, COUNT(id) as nro_reservas 
          FROM alquiler.alquileres 
          WHERE estado = true and p_estado_alquiler_id = 1
          GROUP BY fk_persona_id
        ) tmc ON tmc.fk_persona_id = per.id
        where r.id = ${item.id}
          and r.estado = true
    `);

    return dataResponse || [];
  }
}
