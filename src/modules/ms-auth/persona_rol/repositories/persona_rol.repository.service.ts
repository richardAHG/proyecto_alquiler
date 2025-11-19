import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { persona_rol, Prisma, PrismaClient } from 'generated/prisma';
import { DefaultArgs } from 'generated/prisma/runtime/library';
import {
  IResponsePagination,
  paginationResponse,
} from 'src/common/functions/response-default.function';
import { ExpansionService } from 'src/helper/services/expansion.service';
import {
  IPersonaRolEntity,
  IPersonaRolTable,
  IPersonaRolTableUpdate,
} from '../interfaces';
import {
  DeletePersonaRolRemoveResponse,
  GetPersonaRolFindAllQuery,
  GetPersonaRolFindAllResponse,
  GetPersonaRolFindOneQuery,
  GetPersonaRolFindOneResponse,
  PatchPersonaRolUpdateResponse,
  PostPersonaRolCreateResponse,
} from '../dtos';

type ClientEntity = Prisma.persona_rolDelegate<
  DefaultArgs,
  Prisma.PrismaClientOptions
>;
type ClientManager = PrismaClient;

type ClientRepository = persona_rol;
type ClientWhereRepository = Prisma.persona_rolWhereInput;
type ClientSelectRepository = Prisma.persona_rolSelect;
type ClientOrderRepository = Prisma.persona_rolOrderByWithRelationInput[];
type ClientUpdateManyRepository = Prisma.XOR<
  Prisma.persona_rolUpdateManyMutationInput,
  Prisma.persona_rolUncheckedUpdateManyInput
>;
type ClientFindManyRepository = Prisma.persona_rolFindManyArgs;
type TClientRepository = IPersonaRolEntity;

@Injectable()
export class PersonaRolRepositoryService {
  private readonly entityName = PersonaRolRepositoryService.name;
  private getPrismaEntity(manage?: ClientManager): ClientEntity {
    return manage ? manage.persona_rol : this._prismaService.persona_rol;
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
    createDto: IPersonaRolTable,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PostPersonaRolCreateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.create({
        data: createDto,
      });
      return paginationResponse<PostPersonaRolCreateResponse>(
        new PostPersonaRolCreateResponse({ id: newData.id }),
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
    extraFieldDto: GetPersonaRolFindAllQuery,
  ): Promise<IResponsePagination<GetPersonaRolFindAllResponse[]>> {
    const {
      limit,
      page,
      offset,
      activo,
      fk_persona_id,
      fk_rol_id,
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
      ...(fk_rol_id !== undefined && { fk_rol_id }),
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
      (item) => new GetPersonaRolFindAllResponse(item),
    );
    return paginationResponse<GetPersonaRolFindAllResponse[]>(
      data,
      totalEntities,
      limit,
      page,
      offset,
    );
  }

  async findOne(
    id: number,
    extraFieldDto?: GetPersonaRolFindOneQuery,
  ): Promise<IResponsePagination<GetPersonaRolFindOneResponse>> {
    const {
      activo,
      fk_persona_id,
      fk_rol_id,
      expandRepo = [],
    } = extraFieldDto || {};
    const whereInput: ClientWhereRepository = {
      id,
      estado: true,
      ...(activo !== undefined && { activo }),
      ...(fk_persona_id !== undefined && { fk_persona_id }),
      ...(fk_rol_id !== undefined && { fk_rol_id }),
    };
    const response: ClientRepository = await this.getPrismaEntity().findFirst({
      where: whereInput,
    });
    if (!response) throw new NotFoundException('Recurso no encontrado');
    const [responseModified] = await this._expansionService.apply<
      ClientRepository,
      TClientRepository
    >(this.entityName, [response], expandRepo || []);
    return paginationResponse<GetPersonaRolFindOneResponse>(
      new GetPersonaRolFindOneResponse(responseModified),
      1,
      1,
      undefined,
      undefined,
    );
  }

  async update(
    updateDto: IPersonaRolTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<PatchPersonaRolUpdateResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { ...updateDto },
      });
      return paginationResponse<PatchPersonaRolUpdateResponse>(
        new PatchPersonaRolUpdateResponse(newData),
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
    removeDto: IPersonaRolTableUpdate,
    id: number,
    manage?: ClientManager,
  ): Promise<IResponsePagination<DeletePersonaRolRemoveResponse>> {
    try {
      const client = this.getPrismaEntity(manage);
      const newData: ClientRepository = await client.update({
        where: { id },
        data: { estado: false, ...removeDto },
      });
      return paginationResponse<DeletePersonaRolRemoveResponse>(
        new DeletePersonaRolRemoveResponse(newData),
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
