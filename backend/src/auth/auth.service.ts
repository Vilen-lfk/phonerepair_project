import { BadRequestException, Injectable, UnauthorizedException } from "@nestjs/common"
import { JwtService } from "@nestjs/jwt"
import * as bcrypt from "bcrypt"
import { UsersService } from "../users/users.service"
import { RegisterDto } from "./dto/register.dto"
import { LoginDto } from "./dto/login.dto"
import { AuthResponseDto } from "./dto/auth-response.dto"
import { User } from "../users/user.entity"

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto): Promise<AuthResponseDto> {
  const existing = await this.usersService.findByEmail(registerDto.email)

  if (existing) {
    throw new BadRequestException("Пользователь уже существует")
  }

  const hashedPassword = await bcrypt.hash(registerDto.password, 10)

  let user = await this.usersService.create(
    registerDto.email,
    hashedPassword,
    registerDto.role,
  )

  // если это админ — ownerId = свой id
  if (registerDto.role === "admin") {
    user.ownerId = user.id
    await (this.usersService as any).usersRepository.save(user)
  }

  return this.buildAuthResponse(user)
}

  async login({ email, password }: LoginDto): Promise<AuthResponseDto> {
    const user = await this.usersService.findByEmail(email)
    if (!user) {
      throw new UnauthorizedException("Неверный email или пароль")
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      throw new UnauthorizedException("Неверный email или пароль")
    }

    return this.buildAuthResponse(user)
  }

  private buildAuthResponse(user: User): AuthResponseDto {
    const payload = { sub: user.id, email: user.email, role: user.role }
    const accessToken = this.jwtService.sign(payload)
    const { password, ...safeUser } = user
    return { accessToken, user: safeUser as User }
  }
}


