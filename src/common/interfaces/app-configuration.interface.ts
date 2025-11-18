export interface IAppConfiguration {
  app?: IAppOptionsConfiguration;
  jwt?: IAppJWTConfiguration;
}

interface IAppOptionsConfiguration {
  port: number;
}

interface IAppJWTConfiguration {
  secretKey: string;
  expiresIn: string;
}
