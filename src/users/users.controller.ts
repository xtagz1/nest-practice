import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async getAllUsers() {
    return this.usersService.searchAndfindAll();
  }

  @Get(':id')
  async getUserById(@Param('id', ParseIntPipe) id: string) {
    return this.usersService.findOne(id);
  }
}
