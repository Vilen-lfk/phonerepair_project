import { User } from "../../users/user.entity"

export class AuthResponseDto {
  accessToken: string
  user: User
}


