import {
  ApiBodyOptions,
  ApiOperationOptions,
  ApiParamOptions,
  ApiResponseOptions,
} from '@nestjs/swagger';

// Documentar base del controlador
export interface IControllerDocs {
  controller: IControllerItemController;
}

interface IControllerItemController {
  tag: string;
  description: string;
  path: string;
}

// Documentar endpoint del controlador
export interface IEndpointDocs {
  operation: ApiOperationOptions;
  body?: ApiBodyOptions;
  params?: IParamEndpointDocs;
  responses?: IResponseEndpointDocs;
  auth?: string;
  consumes?: string;
}

interface IParamEndpointDocs {
  [key: string]: ApiParamOptions | undefined;
}

interface IResponseEndpointDocs {
  success?: ApiResponseOptions; // 200
  created?: ApiResponseOptions; // 201
  badRequest?: ApiResponseOptions; // 400
  unuthorized?: ApiResponseOptions; // 401
  notFound?: ApiResponseOptions; // 404
  conflict?: ApiResponseOptions; // 409
  serverError?: ApiResponseOptions; // 500
  notImplementd?: ApiResponseOptions; // 501
  [key: string]: ApiResponseOptions | undefined;
}

//Functions Api Decorator
export interface IConfigurationApiResponseDefault {
  description?: string;
  contentType?: string;
}

export interface IExamplesApiResponseDefault {
  summary?: string;
  value: any;
}
