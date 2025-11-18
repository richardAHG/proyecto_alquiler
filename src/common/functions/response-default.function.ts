import { HttpStatus, InternalServerErrorException } from '@nestjs/common';
import { PrismaClient } from 'generated/prisma';
import { IUserJWT } from '../interfaces/user-jwt.interface';
type ClientManager = PrismaClient;
export interface IResponsePagination<T> {
  data: T;
  meta: IMetaPagination;
}

export interface IResponseDefault<T> {
  success: boolean;
  statusCode: number;
  data: T;
  meta: IMetaPagination;
  message: string;
}

export interface IMetaPagination {
  total: number;
  limit: number;
  page?: number;
  offset?: number;
  totalPages?: number;
  hasNext?: boolean;
  hasPrev?: boolean;
}

export function responseDefault<T>(
  data: T,
  message?: string,
  success?: boolean,
  statusCode?: number,
  meta?: IMetaPagination,
): IResponseDefault<T> {
  const newStatusCode = statusCode || HttpStatus.OK;
  const isSuccessCode = newStatusCode >= 200 && newStatusCode <= 299;
  return {
    success: success ?? isSuccessCode,
    statusCode: newStatusCode,
    data,
    meta,
    message: isSuccessCode
      ? message || 'Operacion exitosa'
      : 'Error en la operacion',
  };
}

export async function executeTransaction<T>(
  serviceFn: (transaction: ClientManager) => Promise<T>,
  manage?: ClientManager,
  entityManager?: any,
): Promise<T> {
  if (manage) {
    // Usar transacción existente
    return await serviceFn(manage);
  } else if (entityManager) {
    // Crear nueva transacción
    return await entityManager.$transaction(serviceFn);
  } else {
    throw new InternalServerErrorException(
      'Se requiere entityManager si no se provee manage',
    );
  }
}

export function paginationResponse<T>(
  data: T,
  total: number,
  limit: number,
  page?: number,
  offset?: number,
): IResponsePagination<T> {
  const skip = (page !== undefined ? (page - 1) * limit : offset) || 0;

  const response: IResponsePagination<T> = {
    data,
    meta: {
      total,
      limit,
      page,
      offset,
      hasNext: (skip || 0) + limit < total,
      hasPrev: (skip || 0) > 0,
      totalPages: Math.ceil(total / limit),
    },
  };

  return response;
}

export const formatEnum = <T extends object>(enumObj: T): string =>
  Object.entries(enumObj)
    .filter(([key]) => isNaN(Number(key)))
    .map(([key, value]) => `(${key})(${formatValue(value)})`)
    .join(' - ');

// Para arrays con tipado genérico
export const formatArray = <T>(array: T[]): string =>
  array.map((value, index) => `[${index}] (${value})`).join(' - ');

const formatValue = (value: any): string => {
  if (typeof value === 'string') return `"${value}"`;
  if (typeof value === 'number') return value.toString();
  return String(value);
};

