import { ValidationPipe } from '@nestjs/common';
import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';
import { ConfigModuleOptions } from '@nestjs/config';
import configuration from 'src/config/configuration';
import { validateEnv } from 'src/config/env.validation';

// Permite solicitudes desde otros dominios
// Controlan acceso a nuestra API (dominios, metodos, headers permitidos)
export const AppCorsConfiguration: CorsOptions = {
  origin: ['https://tufrontend.com', 'https://otrodominio.com'],
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: 'Content-Type, Authorization',
  credentials: true,
};

export const AppEnvConfiguration: ConfigModuleOptions = {
  validate: validateEnv,
  isGlobal: true,
  envFilePath: `.env`,
  load: [configuration],
  validationOptions: {
    allowUnknown: true, // Permite variables no definidas en el schema
    abortEarly: false, // Muestra todos los errores, no solo el primero
  },
};

export const AppGlobalPipesConfiguration: ValidationPipe = new ValidationPipe({
  transform: true, // Intenta transformar al tipo de dato
  whitelist: true, // Elimina propiedades no definidas explicitamente
  forbidNonWhitelisted: true, // Rechaza peticion si contiene propiedades no definidas explicitamente
  transformOptions: {
    enableImplicitConversion: true, // Convierte primitivos de DTOS
  },
});

export const AppGlobalPrefixConfiguration = '/v1';
