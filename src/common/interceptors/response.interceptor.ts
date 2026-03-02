import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import type { Response, Request } from 'express';

import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { ControllerResponse } from 'src/types/controllerResponse.type';
import { GenerateResponseMessage } from 'src/utils/generateResponseMessage';

interface IResponse<T> {
  isSuccess: boolean;
  statusCode: number;
  message?: string;
  data?: T | null;
}

// This interceptor only responsible for returning a response to the client

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<
  T,
  IResponse<T>
> {
  private readonly logger = new Logger(ResponseInterceptor.name);
  private generateMessage = new GenerateResponseMessage();
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<IResponse<T>> {
    const response: Response = context.switchToHttp().getResponse();
    const request: Request = context.switchToHttp().getRequest();
    const now = Date.now();

    let statusCode = response.statusCode;
    const method = request.method;

    return next.handle().pipe(
      // Logging (Tap)
      tap(() => {
        this.logger.log(`Request takes ${Date.now() - now}ms to completed `);
      }),

      // Response (Map)
      map((val: ControllerResponse<T>): IResponse<T> => {
        let message: string =
          this.generateMessage.generateResponseMessage(method);

        if (val.dataResponse === null) {
          message = 'There is no data...';
          statusCode = 404;
        }

        return {
          statusCode,
          isSuccess: true,
          message,
          data: val.dataResponse,
        };
      }),
    );
  }
}
