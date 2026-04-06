import { Injectable } from '@nestjs/common';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';

@Injectable()
@AllowAnonymous()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
