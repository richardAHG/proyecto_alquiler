import { SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';

import { IAppConfiguration } from './common/interfaces/app-configuration.interface';
import {
  SwaggerConfiguration,
  SwaggerDocumentConfig,
  SwaggerPrefixConfiguration,
} from './common/constants/swagger-configuration.const';
import {
  AppGlobalPipesConfiguration,
  AppGlobalPrefixConfiguration,
} from './common/constants/app-configuration.const';
import { AppModule } from './app/app.module';
import { EnvVars } from './config/configuration';
import * as express from 'express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const _configService = app.get(ConfigService<IAppConfiguration>);
  app.use('/uploads', express.static(join(__dirname, '..', 'uploads')));
  // const _logger = app.get(LoggerCustomService);
  app.enableCors();
  app.useGlobalPipes(AppGlobalPipesConfiguration);
  //SWAGGER
  const SwaggerDocument = SwaggerModule.createDocument(
    app,
    SwaggerDocumentConfig,
  );
  SwaggerModule.setup(
    SwaggerPrefixConfiguration,
    app,
    SwaggerDocument,
    SwaggerConfiguration,
  );
  app.setGlobalPrefix(AppGlobalPrefixConfiguration);
  await app.listen(EnvVars.app.port);
  // _logger.assignedOwnerName('MS-ATS-SST');
  console.log(`Serve running on port ${EnvVars.app.port}`);
}
bootstrap();
