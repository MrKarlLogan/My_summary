import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostsDTO } from './dto/posts.dto';

@Controller('/posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get('')
  getAll() {
    return this.postsService.findAll();
  }

  @Post()
  createPost(@Body() body: CreatePostsDTO) {
    return this.postsService.createPost(body);
  }

  @Delete(':id')
  deletePost(@Param('id') id: string) {
    return this.postsService.detelePost(id);
  }
}
