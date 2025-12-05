import {
  Body,
  Controller,
  InternalServerErrorException,
  Post,
  ForbiddenException,
} from '@nestjs/common';
import { BrandsService } from './brands.service';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { NotAllowedError } from 'src/@shared/error/not-allowed-error';
import { NotFoundError } from 'src/@shared/error/not-found-error';
import { createBrandDocs, CreateBrandRequestDto } from './dto/create-brand-dto';
import { UseGuards } from '@nestjs/common';
import { JwtGuard } from 'src/@shared/jwt/auth.guard';
import { UserFromJwt } from 'src/@shared/jwt/jwt-decorator';
import { Id } from 'src/@core/id';

@ApiTags('brands')
@Controller('brands')
export class BrandsController {
  constructor(private readonly brandsService: BrandsService) {}

  @UseGuards(JwtGuard)
  @Post()
  @ApiOperation({
    summary: 'Criar uma nova marca',
    operationId: 'createBrand',
  })
  @ApiBody(createBrandDocs.request)
  @ApiResponse(createBrandDocs.response[201])
  @ApiResponse(createBrandDocs.response[403])
  @ApiResponse(createBrandDocs.response[500])
  async createBrand(
    @Body() body: CreateBrandRequestDto,
    @UserFromJwt('id') userId: Id,
  ) {
    const response = await this.brandsService.createBrand({
      name: body.name,
      description: body.description,
      userId,
    });

    if (!response.success) {
      const error = response.error;

      if (error instanceof NotFoundError || error instanceof NotAllowedError) {
        throw new ForbiddenException(error.message);
      }

      console.error('[CreateBrand] Error:', error);
      throw new InternalServerErrorException('Erro ao criar marca');
    }
  }
}
