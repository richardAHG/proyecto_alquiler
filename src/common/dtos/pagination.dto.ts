import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsPositive } from 'class-validator';
export interface IPaginationDto {
  limit?: number;
  page?: number;
  offset?: number;
}

export class PaginationDto implements IPaginationDto {
  @ApiProperty({
    description: `Número de página actual. 
  - Debe ser numérico
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
    minimum: 1,
  })
  @IsOptional({ message: 'page es opcional' })
  @IsNumber({}, { message: 'page debe ser numerico' })
  @IsPositive({ message: 'page debe ser numérico positivo' })
  @Type(() => Number)
  page?: number;
  @ApiProperty({
    description: `Cantidad registros por pagina. 
  - Debe ser numérico
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
  })
  @IsOptional({ message: 'limit es opcional' })
  @IsNumber({}, { message: 'limit debe ser numerico' })
  @IsPositive({ message: 'limit debe ser numérico positivo' })
  @Type(() => Number)
  limit?: number;
  @ApiProperty({
    description: `Cantidad registros a saltar. 
  - Debe ser numérico
  - Debe ser positivo`,
    example: 1,
    required: false, // IsOptional
    type: Number,
  })
  @IsOptional({ message: 'offset es opcional' })
  @IsNumber({}, { message: 'offset debe ser numerico' })
  @Type(() => Number)
  offset?: number;
  constructor(objeto: Partial<PaginationDto>) {
    Object.assign(this, objeto);
  }
}
