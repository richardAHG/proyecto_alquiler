import { DocumentBuilder, SwaggerCustomOptions } from '@nestjs/swagger';
import { SecuritySchemeObject } from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';
import { TipoAutorizacionEnum } from '../enums/swagger.enum';
import { AppGlobalPrefixConfiguration } from './app-configuration.const';

export const SwaggerConfiguration: SwaggerCustomOptions = {
  swaggerOptions: {
    docExpansion: 'none',
    filter: true,
    showRequestDuration: true,
    // operationsSorter: 'method',
    tagsSorter: 'alpha',
  },
  customSiteTitle: 'Documentacion API',
  //   customfavIcon: 'logo.png',
  customCss: `
      .topbar { background-color: #2c3e50; }
    `,
};

export const BearerAuthConfiguration: SecuritySchemeObject = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description: 'Ingrese el token JWT en el formato: Bearer <token>',
};

export const SwaggerDocumentConfig = new DocumentBuilder()
  .setTitle('Documentacion de API')
  .setDescription('Listado de endpoints')
  .setVersion('1.0')
  .addServer(AppGlobalPrefixConfiguration)
  .addBearerAuth(BearerAuthConfiguration, TipoAutorizacionEnum.JWT_AUTH)
  .build();

  export const SwaggerPrefixConfiguration = 'api';