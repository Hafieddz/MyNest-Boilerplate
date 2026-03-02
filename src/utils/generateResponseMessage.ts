import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class GenerateResponseMessage {
  private method: string;

  public generateResponseMessage(method: string): string {
    switch (method) {
      case 'GET':
        return 'Data fetched successfully';
      case 'POST':
        return 'Data created successfully';
      case 'DELETE':
        return 'Data deleted successfully';
      case 'PUT':
        return 'Data updated successfully';
      case 'PATCH':
        return 'Data updated successfully';
      default:
        throw new BadRequestException('Unknow HTTP Method');
    }
  }
}
