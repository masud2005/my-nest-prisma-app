import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Controller('posts')
export class PostsController {
    constructor(private postsService: PostsService) { }

    @Post()
    createPost(@Body() body: CreatePostDto) {
        return this.postsService.createPost(body);
    }

    @Get()
    getAllPosts() {
        return this.postsService.getAllPosts()
    }

    @Get(":id")
    getSinglePost(@Param("id", ParseIntPipe) id: number) {
        return this.postsService.getSinglePost(id);
    }

    @Patch(":id")
    updatePost(@Param("id", ParseIntPipe) id: number, @Body() body: UpdatePostDto) {
        return this.postsService.updatePost(id, body);
    }

    @Delete(":id")
    deletePost(@Param("id", ParseIntPipe) id: number) {
        return this.postsService.deletePost(id);
    }
}
