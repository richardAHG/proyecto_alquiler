import { Injectable } from '@nestjs/common';

type ExpansionHandler<T, R = any> = (item: T) => Promise<R>;

@Injectable()
export class ExpansionService {
  private readonly expansionHandlers = new Map<
    string,
    ExpansionHandler<any, any>
  >();

  registerHandler<T, R = any>(
    entityName: string,
    fieldName: string,
    handler: ExpansionHandler<T, R>,
  ) {
    const key = `${entityName}:${fieldName}`;
    this.expansionHandlers.set(key, handler);
  }

  async applyExpansions<T extends object>(
    item: T,
    expandFields: string[],
    entityName: string,
  ): Promise<T & { [key: string]: any }> {
    const result: any = { ...item };

    for (const field of expandFields) {
      const key = `${entityName}:${field}`;
      const handler = this.expansionHandlers.get(key);
      if (handler) {
        result[field] = await handler(item);
      }
    }

    return result;
  }

  async applyExpansionsToArray<T extends object>(
    items: T[],
    expandFields: string[],
    entityName: string,
  ): Promise<(T & { [key: string]: any })[]> {
    return Promise.all(
      items.map((item) => this.applyExpansions(item, expandFields, entityName)),
    );
  }

  async apply<TEntity, IEntity>(
    repositoryName: string,
    items: Partial<TEntity>[],
    expandFields: string[],
  ): Promise<Partial<IEntity>[]> {
    // Aplicar expansiones si se solicitan
    if (expandFields && expandFields.length > 0) {
      const expandedItems = await this.applyExpansionsToArray(
        items,
        expandFields,
        repositoryName,
      );
      return expandedItems as unknown as Partial<IEntity>[];
    }

    return items as unknown as Partial<IEntity>[];
  }
}
