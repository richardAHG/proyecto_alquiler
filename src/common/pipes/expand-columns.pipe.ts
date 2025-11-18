import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ExpandPipe implements PipeTransform {
  private allowedFields: string[];
  private errorMessage: string;

  constructor(config: string[]) {
    if (!Array.isArray(config))
      throw new BadRequestException('Configuracion vacia');
    this.allowedFields = config;
    this.errorMessage = `Campos expand no válidos. Campos permitidos: ${config.join(', ')}`;
  }

  transform(value: string): string[] {
    if (!value) return [];

    // Campos permitidos de metadatos tienen prioridad
    if (this.allowedFields.length === 0) {
      throw new BadRequestException(this.errorMessage);
    }

    const items = value
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    const invalidFields = items.filter(
      (item) => !this.allowedFields.includes(item),
    );

    if (invalidFields.length > 0) {
      throw new BadRequestException(
        this.errorMessage
          .replace('{invalid}', invalidFields.join(', '))
          .replace('{allowed}', this.allowedFields.join(', ')),
      );
    }

    return items;
  }

  // Método estático para crear instancias fácilmente
  static create(allowedFields: string[]): ExpandPipe {
    if (!Array.isArray(allowedFields))
      throw new BadRequestException('Configuracion vacia');
    return new ExpandPipe(allowedFields);
  }
}
