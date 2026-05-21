import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { MatchService } from './match.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('match')
export class MatchController {
    constructor(private matchService: MatchService) { }

    @Post('swipe')
    swipe(@Request() req: any, @Body() body: { receiverId: string; liked: boolean }) {
        return this.matchService.swipe(req.user.id, body.receiverId, body.liked);
    }

    @Get()
    getMyMatches(@Request() req: any) {
        return this.matchService.getMyMatches(req.user.id);
    }
}