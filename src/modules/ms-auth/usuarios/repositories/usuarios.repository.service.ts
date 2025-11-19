import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, PrismaClient, usuarios } from 'generated/prisma';
import { DefaultArgs } from 'generated/prisma/runtime/library';
import { PrismaService } from 'src/prisma/prisma.service';
import {
  IUsuarioEntity,
  IUsuarioTable,
  IUsuarioTableUpdate,
} from '../interfaces';
import { ExpansionService } from 'src/helper/services/expansion.service';
import {
  IResponsePagination,
  paginationResponse,
} from 'src/common/functions/response-default.function';
import {
  DeleteUsuarioRemoveResponse,
  GetUsuarioFindAllQuery,
  GetUsuarioFindAllResponse,
  GetUsuarioFindOneQuery,
  GetUsuarioFindOneResponse,
  PatchUsuarioUpdateResponse,
  PostUsuarioCreateResponse,
} from '../dtos';
type ClientEntity = Prisma.usuariosDelegate<
  DefaultArgs,
  Prisma.PrismaClientOptions
>;
type ClientManager = PrismaClient;

type ClientRepository = usuarios;
type ClientWhereRepository = Prisma.usuariosWhereInput;
type ClientSelectRepository = Prisma.usuariosSelect;
type ClientOrderRepository = Prisma.usuariosOrderByWithRelationInput[];
type ClientUpdateManyRepository = Prisma.XOR<
  Prisma.usuariosUpdateManyMutationInput,
  Prisma.usuariosUncheckedUpdateManyInput
>;
type ClientFindManyRepository = Prisma.usuariosFindManyArgs;
type TClientRepository = IUsuarioEntity;

@Injectable()
export class UsuariosRepositoryService {
  private readonly entityName = UsuariosRepositoryService.name;
  private getPrismaEntity(manage?: PrismaClient): ClientEntity {
    return manage ? manage.usuarios : this._prismaService.usuarios;
  }
  constructor(
    private readonly _expansionService: ExpansionService,
    private readonly _prismaService: PrismaService,
  ) {
    this.registerHandlers();
  }

  private registerHandlers() {
    // this.expansionService.registerHandler<
    //   IUsuarioEntity,
    //   IUsuarioEntity['tip']
    // >('tip', this.tipExpand.bind(this));
  }

  async create(
    createDto: IUsuarioTable,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PostUsuarioCreateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.create({
        data: createDto,
      });
      return paginationResponse<PostUsuarioCreateResponse>(
        new PostUsuarioCreateResponse({ id: newData.id }),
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
    extraFieldDto: GetUsuarioFindAllQuery,
  ): Promise<IResponsePagination<GetUsuarioFindAllResponse[]>> {
    const {
      limit,
      page,
      offset,
      activo,
      fk_persona_id,
      p_codigo_pais_id,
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
      ...(p_codigo_pais_id !== undefined && { p_codigo_pais_id }),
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
      (item) => new GetUsuarioFindAllResponse(item),
    );
    return paginationResponse<GetUsuarioFindAllResponse[]>(
      data,
      totalEntities,
      limit,
      page,
      offset,
    );
  }

  async findOne(
    id: number,
    extraFieldDto?: GetUsuarioFindOneQuery,
  ): Promise<IResponsePagination<GetUsuarioFindOneResponse>> {
    const {
      activo,
      fk_persona_id,
      p_codigo_pais_id,
      expandRepo = [],
    } = extraFieldDto || {};
    const whereInput: ClientWhereRepository = {
      id,
      estado: true,
      ...(activo !== undefined && { activo }),
      ...(fk_persona_id !== undefined && { fk_persona_id }),
      ...(p_codigo_pais_id !== undefined && { p_codigo_pais_id }),
    };
    const response: ClientRepository = await this.getPrismaEntity().findFirst({
      where: whereInput,
    });
    if (!response) throw new NotFoundException('Recurso no encontrado');
    const [responseModified] = await this._expansionService.apply<
      ClientRepository,
      TClientRepository
    >(this.entityName, [response], expandRepo || []);
    return paginationResponse<GetUsuarioFindOneResponse>(
      new GetUsuarioFindOneResponse(responseModified),
      1,
      1,
      undefined,
      undefined,
    );
  }

  async update(
    updateDto: IUsuarioTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PatchUsuarioUpdateResponse>> {
    try {
      console.log(updateDto,id)
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { ...updateDto },
      });
      return paginationResponse<PatchUsuarioUpdateResponse>(
        new PatchUsuarioUpdateResponse(newData),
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
    removeDto: IUsuarioTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<DeleteUsuarioRemoveResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { estado: false, ...removeDto },
      });
      return paginationResponse<DeleteUsuarioRemoveResponse>(
        new DeleteUsuarioRemoveResponse(newData),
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

  //TODO: EXTRAPATTERNS
}
