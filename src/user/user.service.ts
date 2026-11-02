import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { user } from './user.entity';
import { Repository } from 'typeorm';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
    constructor(@InjectRepository(user) private userRepository: Repository<user>) { }

    async createUser(userDto: CreateUserDto): Promise<user> {
        const newUser = this.userRepository.create(userDto);
        return this.userRepository.save(newUser);
    }

    async findAll(): Promise<user[]> {
        return this.userRepository.find();
    }

    async findByName(name: string): Promise<user[] | null> {
        if (name) {
            return this.userRepository.find({ where: { name: name } });
        }
        return this.findAll();
    }

    async findOne(id: number): Promise<user | null> {
        return this.userRepository.findOne({ where: { id: id } });
    }

    async updateUser(id: number, userDto: UpdateUserDto): Promise<user | null> {
        const existingUser = await this.findOne(id);
        if (!existingUser) {
            return null;
        }
        Object.assign(existingUser, userDto);
        return this.userRepository.save(existingUser);
    }


    async deleteUser(id: number): Promise<user | null> {
        const existingUser = await this.findOne(id);
        if (!existingUser) {
            return null;
        }
        await this.userRepository.remove(existingUser);
        return existingUser;
    }
}
