import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { MessagesService } from './messages.service';
import type { CreateMessageDto } from './dtos/create-message.dto';
import type { UpdateMessageDto } from './dtos/update-message.dto';
import { AnonymousMessage as AnonymousMessageModel } from 'prisma/generated/client';
import { ControllerResponse } from 'src/types/controllerResponse.type';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';

@AllowAnonymous()
@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  // Implement Dynamic Search
  @Get()
  async getMessages(): Promise<ControllerResponse<
    AnonymousMessageModel[]
  > | null> {
    try {
      const messages = await this.messagesService.getAll();

      return {
        dataResponse: messages,
      };
    } catch (error) {
      throw new HttpException(
        'Something went wrong',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('/:id')
  async getMessageById(
    @Param('id') id: string,
  ): Promise<ControllerResponse<AnonymousMessageModel | null>> {
    try {
      console.log('Send the data to the service');
      const messages = await this.messagesService.getById({ id });

      console.log('Send the data to the interceptor');

      return {
        dataResponse: messages,
      };
    } catch (error) {
      throw new HttpException(
        'Something went wrong',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post()
  async createMessage(@Body() createMessageDto: CreateMessageDto) {
    try {
      return this.messagesService.create(createMessageDto);
    } catch (error) {
      throw new HttpException(
        'Something went wrong',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Put('/:id')
  async updateMessage(
    @Param('id') id: string,
    @Body() updateMessageDto: UpdateMessageDto,
  ) {
    console.log(id, updateMessageDto);
    try {
      return this.messagesService.update({ ...updateMessageDto, id });
    } catch (error) {
      throw new HttpException(
        'Something went wrong',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
