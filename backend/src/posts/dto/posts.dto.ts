import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class CreatePostsDTO {
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  @MaxLength(30)
  author: string;

  @IsString()
  @IsNotEmpty()
  post: string;
}

export class GetPostsDTO {
  id: string;
  author: string;
  post: string;

  @Transform(
    ({ value }: { value: Date }) =>
      `${value.toLocaleDateString()} - ${value.toTimeString().split(' ')[0]}`,
  )
  createdDate: string;
}
