import { registerAs } from '@nestjs/config';

import { IAppConfiguration } from 'src/common/interfaces/app-configuration.interface';

export const EnvVars: IAppConfiguration = {};

// Configuración de NestJS
export default registerAs<IAppConfiguration>('', () => {
  const { APP_PORT, JWT_SECRET, JWT_EXPIRES_IN } = process.env;
  // Actualizamos el objeto global
  Object.assign(EnvVars, {
    app: { port: parseInt(APP_PORT, 10) },
    jwt: {
      secretKey: JWT_SECRET,
      expiresIn: JWT_EXPIRES_IN,
    },
  });
  return EnvVars;
});
