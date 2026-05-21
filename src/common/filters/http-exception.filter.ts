import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

@Catch()
export class GlobalHttpExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    // handle RpcException payload
    if (exception instanceof RpcException) {
      const errorResponse = exception.getError();

      const message =
        typeof errorResponse === 'string'
          ? errorResponse
          : (errorResponse as any)?.message || 'Microservice error';

      return response.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message,
        data: null,
      });
    }

    // handle normal http exceptions
    const statusCode =
      exception?.status && typeof exception.status === 'number'
        ? exception.status
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception?.response?.message ||
      exception?.message ||
      'Internal server error';

    return response.status(statusCode).json({
      success: false,
      message,
      data: null,
    });
  }
}