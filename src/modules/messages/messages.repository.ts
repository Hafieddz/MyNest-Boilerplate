import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { CreateMessageDto } from './dtos/create-message.dto';
import {
  AnonymousMessageCreateInput,
  AnonymousMessageUpdateInput,
  AnonymousMessageWhereInput,
} from 'prisma/generated/models';
import { AnonymousMessage, Prisma } from 'prisma/generated/client';
import { UpdateMessageDto } from './dtos/update-message.dto';

@Injectable()
export class MessagesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async message(
    where: Prisma.AnonymousMessageWhereUniqueInput,
  ): Promise<AnonymousMessage | null> {

    console.log("got data");
    
    const message = await this.prisma.anonymousMessage.findUnique({
      where,
    });

    console.log("return the data");

    return message;
  }

  async getMessages(
    where?: Prisma.AnonymousMessageWhereInput,
  ): Promise<AnonymousMessage[] | null> {
    // return this.prisma.message.findMany();
    const messages = await this.prisma.anonymousMessage.findMany({ where });

    return messages;
  }

  async create(
    createMessageDto: CreateMessageDto,
  ): Promise<AnonymousMessageCreateInput> {
    const createdAnonymousMsg = await this.prisma.anonymousMessage.create({
      data: {
        text: createMessageDto.text,
        sender: createMessageDto.sender,
      },
    });

    return createdAnonymousMsg;
  }

  async update(
    updateMessageDto: UpdateMessageDto,
  ): Promise<AnonymousMessage | null> {
    return await this.prisma.anonymousMessage.update({
      data: {
        sender: updateMessageDto.sender,
        text: updateMessageDto.text,
      },
      where: {
        id: updateMessageDto.id,
      },
    });
  }
}
