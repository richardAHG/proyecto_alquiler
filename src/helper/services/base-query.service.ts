import { BadRequestException } from '@nestjs/common';
import { Prisma } from 'generated/prisma';

export abstract class BaseQueryService {
  protected validarPaginacion(page: number, offset: number): void {
    if (page !== undefined && offset !== undefined) {
      throw new BadRequestException(
        'No se puede usar page y offset simultáneamente',
      );
    }
  }

  protected usarPaginacion(page: number, offset: number): boolean {
    return page !== undefined || offset !== undefined;
  }

  protected buildWhereClause(whereConditions: Prisma.Sql[]): Prisma.Sql {
    return whereConditions.length > 0
      ? Prisma.sql`WHERE ${Prisma.join(whereConditions, ' AND ')}`
      : Prisma.sql``;
  }

  protected addFilterConditions(
    buildConditionMap: (key: string, value: any) => Prisma.Sql | null,
    filters: Record<string, any>,
    whereConditions: Prisma.Sql[],
  ): void {
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        const condition = buildConditionMap(key, value);
        if (condition) {
          whereConditions.push(condition);
        }
      }
    });
  }

  protected applyPagination(
    dataQuery: Prisma.Sql,
    limit: number,
    page?: number,
    offset?: number,
  ): Prisma.Sql {
    if (!this.usarPaginacion(page, offset)) {
      return dataQuery;
    }

    const skip = page !== undefined ? (page - 1) * limit : offset;
    return Prisma.sql`
      ${dataQuery} 
      LIMIT ${limit} OFFSET ${skip}
    `;
  }
}
