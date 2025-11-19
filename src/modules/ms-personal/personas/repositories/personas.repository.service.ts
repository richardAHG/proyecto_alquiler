import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { personas, Prisma, PrismaClient } from 'generated/prisma';
import { DefaultArgs } from 'generated/prisma/runtime/library';
import {
  IResponsePagination,
  paginationResponse,
} from 'src/common/functions/response-default.function';
import { ExpansionService } from 'src/helper/services/expansion.service';
import {
  IPersonaEntity,
  IPersonaTable,
  IPersonaTableUpdate,
} from '../interfaces';
import {
  DeletePersonaRemoveResponse,
  GetPersonaFindAllQuery,
  GetPersonaFindAllResponse,
  GetPersonaFindOneQuery,
  GetPersonaFindOneResponse,
  PatchPersonaUpdateResponse,
  PostPersonaCreateResponse,
} from '../dtos';

type ClientEntity = Prisma.personasDelegate<
  DefaultArgs,
  Prisma.PrismaClientOptions
>;
type ClientManager = PrismaClient;

type ClientRepository = personas;
type ClientWhereRepository = Prisma.personasWhereInput;
type ClientSelectRepository = Prisma.personasSelect;
type ClientOrderRepository = Prisma.personasOrderByWithRelationInput[];
type ClientUpdateManyRepository = Prisma.XOR<
  Prisma.personasUpdateManyMutationInput,
  Prisma.personasUncheckedUpdateManyInput
>;
type ClientFindManyRepository = Prisma.personasFindManyArgs;
type TClientRepository = IPersonaEntity;

@Injectable()
export class PersonasRepositoryService {
  private readonly entityName = PersonasRepositoryService.name;
  private getPrismaEntity(manage?: ClientManager): ClientEntity {
    return manage ? manage.personas : this._prismaService.personas;
  }

  constructor(
    private readonly _expansionService: ExpansionService,
    private readonly _prismaService: PrismaService,
  ) {
    this.registerHandlers();
  }

  private registerHandlers() {
    // this._expansionService.registerHandler<TClientRepository, TClientRepository['tip']>(
    //   this.entityName,
    //   'tip',
    //   this.tipExpand.bind(this),
    // );
  }

  async create(
    createDto: IPersonaTable,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PostPersonaCreateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.create({
        data: createDto,
      });
      return paginationResponse<PostPersonaCreateResponse>(
        new PostPersonaCreateResponse({ id: newData.id }),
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
    extraFieldDto: GetPersonaFindAllQuery,
  ): Promise<IResponsePagination<GetPersonaFindAllResponse[]>> {
    const {
      limit,
      page,
      offset,
      activo,
      p_documento_id,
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
      ...(p_documento_id !== undefined && { p_documento_id }),
      ...(nombre !== undefined && {
        OR: [
          { nombre: { contains: nombre, mode: 'insensitive' } },
          { apellido_paterno: { contains: nombre, mode: 'insensitive' } },
          { apellido_materno: { contains: nombre, mode: 'insensitive' } },
        ],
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
      (item) => new GetPersonaFindAllResponse(item),
    );
    return paginationResponse<GetPersonaFindAllResponse[]>(
      data,
      totalEntities,
      limit,
      page,
      offset,
    );
  }

  async findOne(
    id: number,
    extraFieldDto?: GetPersonaFindOneQuery,
  ): Promise<IResponsePagination<GetPersonaFindOneResponse>> {
    const {
      activo,
      p_documento_id,
      nombre,
      expandRepo = [],
    } = extraFieldDto || {};
    const whereInput: ClientWhereRepository = {
      id,
      estado: true,
      ...(activo !== undefined && { activo }),
      ...(p_documento_id !== undefined && { p_documento_id }),
      ...(nombre !== undefined && {
        OR: [
          { nombre: { contains: nombre, mode: 'insensitive' } },
          { apellido_paterno: { contains: nombre, mode: 'insensitive' } },
          { apellido_materno: { contains: nombre, mode: 'insensitive' } },
        ],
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
    return paginationResponse<GetPersonaFindOneResponse>(
      new GetPersonaFindOneResponse(responseModified),
      1,
      1,
      undefined,
      undefined,
    );
  }

  async update(
    updateDto: IPersonaTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PatchPersonaUpdateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { ...updateDto },
      });
      return paginationResponse<PatchPersonaUpdateResponse>(
        new PatchPersonaUpdateResponse(newData),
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
    removeDto: IPersonaTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<DeletePersonaRemoveResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { estado: false, ...removeDto },
      });
      return paginationResponse<DeletePersonaRemoveResponse>(
        new DeletePersonaRemoveResponse(newData),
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
}
