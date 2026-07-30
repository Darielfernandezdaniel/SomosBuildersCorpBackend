import { IsString, IsEmail, IsBoolean, IsNotEmpty, Min, IsIn, IsOptional, IsNumber, isString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export class ContactDataFormDto {
  @ApiProperty({ example: 'Juan Pérez' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'juan@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({ example: '+34123456789' })
  @IsString()
  @IsNotEmpty()
  phone!: string;

  @ApiProperty({ example: 'homeowner', enum: ['homeowner', 'contractor'] })
  @IsString()
  @IsNotEmpty()
  kindClient!: string;

  @ApiProperty({ example: 'new-construction' })
  @IsString()
  @IsNotEmpty()
  service!: string;

  @ApiProperty({ example: 1 })
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  @Min(0)
  bedrooms!: number;

  @ApiProperty({ example: 1 })
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  @Min(0)
  bathrooms!: number;

  @ApiProperty({ example: false })
  @IsBoolean()
  hasGarage!: boolean;

  @ApiProperty({ example: 150 })
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  @Min(0)
  squareFootage!: number;

  @ApiProperty({ example: 'Spanish', enum: ['Spanish', 'English'] })
  @IsString()
  @IsNotEmpty()
  @IsIn(['Spanish', 'English'], { message: 'El idioma debe ser Spanish o English' })
  language!: string;

  // Honeypot: se acepta pero se ignora — nunca llega al servicio
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  website?: string;
}