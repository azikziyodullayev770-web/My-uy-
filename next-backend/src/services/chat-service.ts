import { prisma } from '@/lib/prisma';

export class ChatService {
  static async getConversations(userId: string) {
    return prisma.conversation.findMany({
      where: {
        participants: {
          some: { id: userId },
        },
      },
      include: {
        participants: {
          select: { id: true, name: true, email: true },
        },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });
  }

  static async getMessages(conversationId: string) {
    return prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'asc' },
      include: {
        sender: {
          select: { id: true, name: true },
        },
      },
    });
  }

  static async sendMessage(data: { text: string; senderId: string; conversationId: string }) {
    const message = await prisma.message.create({
      data,
      include: {
        sender: { select: { id: true, name: true } },
      },
    });

    // Update conversation's updatedAt
    await prisma.conversation.update({
      where: { id: data.conversationId },
      data: { updatedAt: new Date() },
    });

    return message;
  }

  static async createConversation(participantIds: string[]) {
    return prisma.conversation.create({
      data: {
        participants: {
          connect: participantIds.map((id) => ({ id })),
        },
      },
      include: {
        participants: {
          select: { id: true, name: true },
        },
      },
    });
  }
}
