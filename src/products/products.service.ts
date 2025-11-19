import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { logger } from '../core/logger/winston.logger';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    try {
      const product = await this.prisma.product.create({
        data: createProductDto,
      });
      logger.info(`Product created: ${product.id}`);
      return product;
    } catch (error) {
      logger.error('Failed to create product', error);
      throw error;
    }
  }

  async findAll() {
    try {
      return await this.prisma.product.findMany();
    } catch (error) {
      logger.error('Failed to fetch products', error);
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      const product = await this.prisma.product.findUnique({
        where: { id },
      });

      if (!product) {
        throw new NotFoundException(`Product with ID ${id} not found`);
      }

      return product;
    } catch (error) {
      logger.error(`Failed to fetch product ${id}`, error);
      throw error;
    }
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    try {
      const product = await this.prisma.product.update({
        where: { id },
        data: updateProductDto,
      });
      logger.info(`Product updated: ${id}`);
      return product;
    } catch (error) {
      logger.error(`Failed to update product ${id}`, error);
      throw error;
    }
  }

  async delete(id: number) {
    try {
      const product = await this.prisma.product.delete({
        where: { id },
      });
      logger.info(`Product deleted: ${id}`);
      return product;
    } catch (error) {
      logger.error(`Failed to delete product ${id}`, error);
      throw error;
    }
  }
}
