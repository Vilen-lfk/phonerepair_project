import { Type } from "class-transformer"
import { IsEnum, IsNumber, IsOptional, IsString, Min, MinLength } from "class-validator"
import { RepairPriority } from "../../common/enums/repair-priority.enum"

export class CreateRepairDto {
  @IsString()
  @MinLength(2)
  phoneModel: string

  @IsString()
  @MinLength(2)
  clientName: string

  @IsString()
  @MinLength(5)
  contactPhone: string

  @IsString()
  @MinLength(5)
  issueDescription: string

  @IsEnum(RepairPriority)
  priority: RepairPriority

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @IsOptional()
  prepayment?: number

  @IsString()
  receiverId: string
}


