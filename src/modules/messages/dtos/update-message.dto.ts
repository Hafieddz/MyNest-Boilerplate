import { Prisma } from 'prisma/generated/client';

export interface UpdateMessageDto extends Prisma.AnonymousMessageUpdateInput {
  id: string;
}
