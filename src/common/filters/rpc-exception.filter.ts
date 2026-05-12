import { Catch, ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

@Catch()
export class RpcValidationFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const message =
      exception?.response?.message ||
      exception?.message ||
      'Internal server error';

    return new RpcException(message);
  }
}