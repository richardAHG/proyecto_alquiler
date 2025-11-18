import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

interface responseException {
  statusCode: number;
  timestamp: string;
  message: string;
  details: any;
}

@Catch(HttpException)
export class GlobalFilter<T> implements ExceptionFilter {
  catch(exception: T, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    // Si la excepción es una HttpException, se puede obtener el estado, si no, se asume un error 500
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const method = request.method;
    const url = request.url;

    console.log({
      status,
      method,
      url,
      message: (exception as any).response.message,
      stack: exception,
    });

    const responseException: responseException = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      message: (exception as any).message || 'Internal server error',
      details: (exception as any).response.message || 'No details',
    };

    // Enviar una respuesta de error al cliente
    response.status(status).json(responseException);
  }
}
