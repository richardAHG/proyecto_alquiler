import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { parametros, Prisma, PrismaClient } from 'generated/prisma';
import { DefaultArgs } from 'generated/prisma/runtime/library';
import {
  IResponsePagination,
  paginationResponse,
} from 'src/common/functions/response-default.function';
import { ExpansionService } from 'src/helper/services/expansion.service';
import {
  IParametroEntity,
  IParametroTable,
  IParametroTableUpdate,
} from '../interfaces';
import {
  DeleteParametroRemoveResponse,
  GetParametroFindAllQuery,
  GetParametroFindAllResponse,
  GetParametroFindOneQuery,
  GetParametroFindOneResponse,
  PatchParametroUpdateResponse,
  PostParametroCreateResponse,
} from '../dtos';

type ClientEntity = Prisma.parametrosDelegate<
  DefaultArgs,
  Prisma.PrismaClientOptions
>;
type ClientManager = PrismaClient;

type ClientRepository = parametros;
type ClientWhereRepository = Prisma.parametrosWhereInput;
type ClientSelectRepository = Prisma.parametrosSelect;
type ClientOrderRepository = Prisma.parametrosOrderByWithRelationInput[];
type ClientUpdateManyRepository = Prisma.XOR<
  Prisma.parametrosUpdateManyMutationInput,
  Prisma.parametrosUncheckedUpdateManyInput
>;
type ClientFindManyRepository = Prisma.parametrosFindManyArgs;
type TClientRepository = IParametroEntity;

@Injectable()
export class ParametrosRepositoryService {
  private readonly entityName = ParametrosRepositoryService.name;
  private getPrismaEntity(manage?: ClientManager): ClientEntity {
    return manage ? manage.parametros : this._prismaService.parametros;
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
    createDto: IParametroTable,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PostParametroCreateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.create({
        data: createDto,
      });
      return paginationResponse<PostParametroCreateResponse>(
        new PostParametroCreateResponse({ id: newData.id }),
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
    extraFieldDto: GetParametroFindAllQuery,
  ): Promise<IResponsePagination<GetParametroFindAllResponse[]>> {
    const {
      limit,
      page,
      offset,
      activo,
      fk_persona_id,
      grupo,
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
      ...(grupo !== undefined && {
        grupo: {
          contains: grupo?.toUpperCase(),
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
      (item) => new GetParametroFindAllResponse(item),
    );
    return paginationResponse<GetParametroFindAllResponse[]>(
      data,
      totalEntities,
      limit,
      page,
      offset,
    );
  }

  async findOne(
    id: number,
    extraFieldDto?: GetParametroFindOneQuery,
  ): Promise<IResponsePagination<GetParametroFindOneResponse>> {
    const {
      activo,
      fk_persona_id,
      grupo,
      expandRepo = [],
    } = extraFieldDto || {};
    const whereInput: ClientWhereRepository = {
      id,
      estado: true,
      ...(activo !== undefined && { activo }),
      ...(fk_persona_id !== undefined && { fk_persona_id }),
      ...(grupo !== undefined && {
        grupo: {
          contains: grupo?.toUpperCase(),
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
    return paginationResponse<GetParametroFindOneResponse>(
      new GetParametroFindOneResponse(responseModified),
      1,
      1,
      undefined,
      undefined,
    );
  }

  async update(
    updateDto: IParametroTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PatchParametroUpdateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { ...updateDto },
      });
      return paginationResponse<PatchParametroUpdateResponse>(
        new PatchParametroUpdateResponse(newData),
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
    removeDto: IParametroTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<DeleteParametroRemoveResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { estado: false, ...removeDto },
      });
      return paginationResponse<DeleteParametroRemoveResponse>(
        new DeleteParametroRemoveResponse(newData),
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
