import { Controller, Get, Patch, Body, Param, UseGuards, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) { }

    @Get('me')
    getMe(@Request() req: any) {
        return this.usersService.findById(req.user.id);
    }

    @Get('discover')
    discover(@Request() req: any) {
        return this.usersService.findDiscoverable(req.user.id);
    }

    @Get(':id')
    getUser(@Param('id') id: string) {
        return this.usersService.findById(id);
    }

    @Patch('me')
    updateProfile(@Request() req: any, @Body() body: any) {
        return this.usersService.updateProfile(req.user.id, body);
    }
}