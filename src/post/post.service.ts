import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from './post.entity';
import { Repository } from 'typeorm';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostService {

    constructor(@InjectRepository(Post) private postRepository: Repository<Post>) { }

    async createPost(postDto: CreatePostDto): Promise<Post> {
        const newPost = this.postRepository.create(postDto);
        return this.postRepository.save(newPost);
    }

    async findPostByTitle(title: string): Promise<Post[]> {
        if (title) {
            return this.postRepository.find({ where: { title: title } });
        }
        return this.findAll();
    }

    async findAll(): Promise<Post[]> {
        return this.postRepository.find();
    }

    async findOne(id: number): Promise<Post | null> {
        return this.postRepository.findOne({ where: { id: id } });
    }

    async findByUser(userId: number): Promise<Post[]> {
        return this.postRepository.find({ where: { user_id: userId } });
    }

    async updatePost(id: number, postDto: UpdatePostDto): Promise<Post | null> {
        const existingPost = await this.findOne(id);
        if (!existingPost) {
            return null;
        }
        Object.assign(existingPost, postDto);
        return this.postRepository.save(existingPost);
    }

    async deletePost(id: number): Promise<Post | null> {
        const existingPost = await this.findOne(id);
        if (!existingPost) {
            return null;
        }
        await this.postRepository.remove(existingPost);
        return existingPost;
    }

}
