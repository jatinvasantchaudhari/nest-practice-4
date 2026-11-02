import { Column, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { user } from "../user/user.entity";

export class Post {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    content: string;

    @Column()
    user_id: number;

    @ManyToOne(() => user, (user) => user.posts)
    user: user

}