import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { logger } from '../core/logger/winston.logger';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    try {
      const user = await this.prisma.user.create({
        data: createUserDto,
      });
      logger.info(`User created: ${user.id}`);
      return user;
    } catch (error) {
      logger.error('Failed to create user', error);
      throw error;
    }
  }

  async findAll() {
    try {
      return await this.prisma.user.findMany();
    } catch (error) {
      logger.error('Failed to fetch users', error);
      throw error;
    }
  }

  async findOne(id: string) {
    try {
      const user = await this.prisma.user.findUnique({
        where: { id },
      });

      if (!user) {
        throw new NotFoundException(`User with ID ${id} not found`);
      }

      return user;
    } catch (error) {
      logger.error(`Failed to fetch user ${id}`, error);
      throw error;
    }
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    try {
      const user = await this.prisma.user.update({
        where: { id },
        data: updateUserDto,
      });
      logger.info(`User updated: ${id}`);
      return user;
    } catch (error) {
      logger.error(`Failed to update user ${id}`, error);
      throw error;
    }
  }

  async delete(id: string) {
    try {
      const user = await this.prisma.user.delete({
        where: { id },
      });
      logger.info(`User deleted: ${id}`);
      return user;
    } catch (error) {
      logger.error(`Failed to delete user ${id}`, error);
      throw error;
    }
  }
}
