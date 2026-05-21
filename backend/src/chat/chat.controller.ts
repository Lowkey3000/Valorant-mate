import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ChatService } from './chat.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('chat')
export class ChatController {
    constructor(private chatService: ChatService) { }

    @Get(':roomId/messages')
    getMessages(@Param('roomId') roomId: string) {
        return this.chatService.getMessages(roomId);
    }
}