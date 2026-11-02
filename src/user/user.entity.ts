import { Column, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Post } from "../post/post.entity";

export class user {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    email: string;

    @Column()
    password: string;

    @OneToMany(() => Post, (post) => post.user_id)
    posts: Post[];

}