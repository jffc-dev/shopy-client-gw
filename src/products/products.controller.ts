import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  Inject,
} from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';
import { NATS_SERVICE } from 'src/config';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { GetOneProductDto } from './dto/output/get-one-product';

@Controller('products')
export class ProductsController {
  constructor(@Inject(NATS_SERVICE) private readonly natsClient: ClientProxy) {}

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.natsClient.send('create.product', createProductDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.natsClient.send('find.all.products', { ...paginationDto });
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    // return this.natsClient
    //   .send<GetOneProductDto>('find.one.product', { id: Number(id) })
    //   .pipe(
    //     catchError((error) => {
    //       throw new RpcException(error);
    //     }),
    //   );
    try {
      const product: GetOneProductDto = await firstValueFrom(
        this.natsClient.send('find.one.product', { id }),
      );
      return product;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    try {
      const product: GetOneProductDto = await firstValueFrom(
        this.natsClient.send('update.product', {
          id: +id,
          ...updateProductDto,
        }),
      );
      return product;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      const product: GetOneProductDto = await firstValueFrom(
        this.natsClient.send('delete.product', { id: +id }),
      );
      return product;
    } catch (error) {
      throw new RpcException(error);
    }
  }
}
