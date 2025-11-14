import { IsEnum, IsOptional } from "class-validator"
import { InventoryStatus } from "../../common/enums/inventory-status.enum"

export class InventoryQueryDto {
  @IsOptional()
  @IsEnum(InventoryStatus)
  status?: InventoryStatus
}


