import { Type } from "class-transformer"
import { IsNumber, IsOptional, IsString, Min, MinLength } from "class-validator"

export class CreateSaleDto {
  @IsString()
  @MinLength(2)
  phoneModel: string

  @Type(() => Number)
  @IsNumber()
  @Min(1)
  memoryGb: number

  @IsString()
  @MinLength(2)
  buyerName: string

  @IsString()
  @MinLength(5)
  buyerContact: string

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  price: number

  @IsOptional()
  @IsString()
  notes?: string

  @IsString()
  sellerId: string
}


