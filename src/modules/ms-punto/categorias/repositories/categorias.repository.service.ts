import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { categorias, Prisma, PrismaClient } from 'generated/prisma';
import { DefaultArgs } from 'generated/prisma/runtime/library';
import {
  IResponsePagination,
  paginationResponse,
} from 'src/common/functions/response-default.function';
import { ExpansionService } from 'src/helper/services/expansion.service';
import {
  ICategoriaEntity,
  ICategoriaEquiposEntity,
  ICategoriaTable,
  ICategoriaTableUpdate,
} from '../interfaces';
import {
  DeleteCategoriaRemoveResponse,
  GetCategoriaFindAllQuery,
  GetCategoriaFindAllResponse,
  GetCategoriaFindOneQuery,
  GetCategoriaFindOneResponse,
  PatchCategoriaUpdateResponse,
  PostCategoriaCreateResponse,
} from '../dtos';

type ClientEntity = Prisma.categoriasDelegate<
  DefaultArgs,
  Prisma.PrismaClientOptions
>;
type ClientManager = PrismaClient;

type ClientRepository = categorias;
type ClientWhereRepository = Prisma.categoriasWhereInput;
type ClientSelectRepository = Prisma.categoriasSelect;
type ClientOrderRepository = Prisma.categoriasOrderByWithRelationInput[];
type ClientUpdateManyRepository = Prisma.XOR<
  Prisma.categoriasUpdateManyMutationInput,
  Prisma.categoriasUncheckedUpdateManyInput
>;
type ClientFindManyRepository = Prisma.categoriasFindManyArgs;
type TClientRepository = ICategoriaEntity;

@Injectable()
export class CategoriasRepositoryService {
  private readonly entityName = CategoriasRepositoryService.name;
  private getPrismaEntity(manage?: ClientManager): ClientEntity {
    return manage ? manage.categorias : this._prismaService.categorias;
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
      TClientRepository['equipos']
    >(this.entityName, 'equipos', this.equiposExpand.bind(this));
  }

  async create(
    createDto: ICategoriaTable,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PostCategoriaCreateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.create({
        data: createDto,
      });
      return paginationResponse<PostCategoriaCreateResponse>(
        new PostCategoriaCreateResponse({ id: newData.id }),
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
    extraFieldDto: GetCategoriaFindAllQuery,
  ): Promise<IResponsePagination<GetCategoriaFindAllResponse[]>> {
    const {
      limit,
      page,
      offset,
      activo,
      fk_persona_id,
      nivel,
      parent_id,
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
      ...(nivel !== undefined && { nivel }),
      ...(parent_id !== undefined && { parent_id }),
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
      (item) => new GetCategoriaFindAllResponse(item),
    );
    return paginationResponse<GetCategoriaFindAllResponse[]>(
      data,
      totalEntities,
      limit,
      page,
      offset,
    );
  }

  async findOne(
    id: number,
    extraFieldDto?: GetCategoriaFindOneQuery,
  ): Promise<IResponsePagination<GetCategoriaFindOneResponse>> {
    const {
      activo,
      fk_persona_id,
      nivel,
      parent_id,
      nombre,
      expandRepo = [],
    } = extraFieldDto || {};
    const whereInput: ClientWhereRepository = {
      id,
      estado: true,
      ...(activo !== undefined && { activo }),
      ...(fk_persona_id !== undefined && { fk_persona_id }),
      ...(nivel !== undefined && { nivel }),
      ...(parent_id !== undefined && { parent_id }),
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
    return paginationResponse<GetCategoriaFindOneResponse>(
      new GetCategoriaFindOneResponse(responseModified),
      1,
      1,
      undefined,
      undefined,
    );
  }

  async update(
    updateDto: ICategoriaTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PatchCategoriaUpdateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { ...updateDto },
      });
      return paginationResponse<PatchCategoriaUpdateResponse>(
        new PatchCategoriaUpdateResponse(newData),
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
    removeDto: ICategoriaTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<DeleteCategoriaRemoveResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { estado: false, ...removeDto },
      });
      return paginationResponse<DeleteCategoriaRemoveResponse>(
        new DeleteCategoriaRemoveResponse(newData),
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

  private async equiposExpand(
    item: TClientRepository,
  ): Promise<TClientRepository['equipos']> {
    const dataResponse: ICategoriaEquiposEntity[] = await this._prismaService
      .$queryRaw(Prisma.sql`
          select 
            eq.*
          from punto.categorias cat
          inner join punto.equipos eq
            on eq.fk_categoria_id = cat.id
              and eq.estado = true
          where cat.id = ${item.id}
            and cat.estado = true
      `);

    return dataResponse || [];
  }
}
