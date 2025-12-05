import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateBrandRequestDto {
  @ApiProperty({
    description: 'Nome da marca',
    example: 'Brand Name',
    type: String,
    required: true,
    format: 'text',
  })
  @IsString({ message: 'O nome da marca está inválido' })
  @IsNotEmpty({ message: 'O nome da marca é obrigatório' })
  name!: string;

  @ApiProperty({
    description: 'Descrição da marca',
    example: 'Brand Description',
    type: String,
    required: false,
    format: 'text',
  })
  @IsString({ message: 'A descrição da marca está inválida' })
  @IsOptional()
  description?: string;
}

export class CreateBrandResponseDto {}

export const createBrandDocs = {
  request: {
    type: CreateBrandRequestDto,
    examples: {
      data: {
        value: {
          name: 'Brand Name',
          description: 'Brand Description',
        },
      },
    },
  },
  response: {
    201: {
      status: 201,
      description: 'Marca criada com sucesso',
      type: CreateBrandResponseDto,
    },
    403: {
      status: 403,
      description: 'Usuário não autorizado',
    },
    500: {
      status: 500,
      description: 'Erro interno do sistema',
    },
  },
};
