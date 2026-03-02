import { Injectable } from '@nestjs/common';
import { CreateMessageDto } from './dtos/create-message.dto';
import { MessagesRepository } from './messages.repository';
import { Prisma } from 'prisma/generated/client';
import { UpdateMessageDto } from './dtos/update-message.dto';

@Injectable()
export class MessagesService {
  constructor(private messagesRepository: MessagesRepository) {}

  async getAll(where?: Prisma.AnonymousMessageWhereInput) {
    return this.messagesRepository.getMessages(where);
  }

  async getById(where: Prisma.AnonymousMessageWhereUniqueInput) {
    console.log('Send the data to the repos');
    return this.messagesRepository.message(where);
  }

  async create(createMessageDto: CreateMessageDto) {
    console.log(`${createMessageDto}-service`);

    return this.messagesRepository.create(createMessageDto);
  }

  async update(updateMessageDto: UpdateMessageDto) {
    return this.messagesRepository.update(updateMessageDto);
  }
}
