import { BadRequestException, Injectable } from '@nestjs/common';
import { Posts } from './entities/posts.entities';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePostsDTO, GetPostsDTO } from './dto/posts.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Posts) private postsRepository: Repository<Posts>,
  ) {}

  async findAll() {
    const response = await this.postsRepository.find();
    const result = plainToInstance(GetPostsDTO, response);
    return result;
  }

  async createPost(data: CreatePostsDTO) {
    try {
      const { author, post } = data;

      const currentDate = new Date();

      const newPost = {
        author: author.trim(),
        post: post.trim(),
        createdDate: currentDate,
      };

      const createPost = await this.postsRepository.save(newPost);

      const result = plainToInstance(GetPostsDTO, createPost);

      return { message: 'Новый пост создан', post: result };
    } catch (error) {
      if (error instanceof Error)
        throw new BadRequestException(
          `Не удалось создать новый пост. Ошибка: ${error.message}`,
        );
    }
  }

  async detelePost(id: string) {
    try {
      const dbpost = await this.postsRepository.findOne({ where: { id } });
      if (!dbpost)
        throw new BadRequestException(
          `Пользователь с id ${id} не найден в базе`,
        );

      await this.postsRepository.delete(dbpost);

      return { message: `Пользователь с id ${id} успешно удален` };
    } catch (error) {
      if (error instanceof Error)
        throw new BadRequestException(
          `Ошибка при удалении поста: ${error.message}`,
        );
    }
  }
}
