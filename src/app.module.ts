import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { user } from './user/user.entity';
import { PostModule } from './post/post.module';
import { Post } from './post/post.entity';


@Module({
  imports: [UserModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'mysql-nest-jatinvasantchaudhari-d285.e.aivencloud.com',
      port: 17547,
      username: 'avnadmin',
      password: 'AVNS_dFRCv4FPbTReWt0xuqc',
      database: 'defaultdb',
      entities: [user, Post],
      synchronize: true,
    }),
    PostModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
