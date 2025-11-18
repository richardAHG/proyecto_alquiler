import { plainToClass } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsString, validateSync } from 'class-validator';

export class EnvironmentVariables {
  @IsNotEmpty({ message: 'APP_PORT es requerido' })
  @IsNumber({}, { message: 'APP_PORT debe ser numerico' })
  APP_PORT: number;
  @IsNotEmpty({ message: 'JWT_SECRET es requerido' })
  @IsString({ message: 'JWT_SECRET debe ser cadena' })
  JWT_SECRET: string;
  @IsNotEmpty({ message: 'JWT_EXPIRES_IN es requerido' })
  @IsString({ message: 'JWT_EXPIRES_IN debe ser cadena' })
  JWT_EXPIRES_IN: string;
  @IsNotEmpty({ message: 'DATABASE_URL es requerido' })
  @IsString({ message: 'DATABASE_URL debe ser cadena' })
  DATABASE_URL: string;
}

export function validateEnv(config: Record<string, unknown>) {
  //Transforma config a instancia de EnvironmentVariables
  const validatedConfig = plainToClass(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    const errorMessages = errors.flatMap((error) =>
      Object.values(error.constraints).map((message) => message),
    );

    throw new Error(errorMessages.join('\n'));
  }

  return validatedConfig;
}
