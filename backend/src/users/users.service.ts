import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { Repository } from "typeorm"
import { User } from "./user.entity"
import { UserRole } from "../common/enums/user-role.enum"

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async create(
    email: string,
    password: string,
    role: UserRole,
    ownerId?: string,
  ): Promise<User> {
    const user = this.usersRepository.create({
      email,
      password,
      role,
      ownerId,
    })

    return this.usersRepository.save(user)
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { email },
    })
  }

  async findById(id: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { id },
    })
  }

  async findByOwner(ownerId: string): Promise<User[]> {
    return this.usersRepository.find({
      where: { ownerId },
      order: { createdAt: "DESC" },
    })
  }
}