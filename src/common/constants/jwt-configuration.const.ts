import { ConfigService } from '@nestjs/config';
import { JwtModuleOptions } from '@nestjs/jwt';
import { EnvVars } from 'src/config/configuration';
import { IAppConfiguration } from '../interfaces/app-configuration.interface';

export const AppJWTConfiguration = async (
  _configService: ConfigService<IAppConfiguration>,
): Promise<JwtModuleOptions> => ({
  secret: EnvVars.jwt.secretKey,
  signOptions: {
    expiresIn: 360000,
  },
});
