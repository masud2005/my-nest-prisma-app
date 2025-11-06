import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
  Request,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesAuthGuard } from 'src/auth/roles.guard'; // Custom guard for roles
import { Roles } from 'src/auth/roles.decorator'; // Custom decorator

@Controller('posts')
export class PostsController {
  constructor(private postsService: PostsService) {}

  // ✅ Only authenticated users can create posts
  @UseGuards(AuthGuard('jwt'))
  @Post()
  createPost(@Body() body: CreatePostDto, @Request() req) {
    // req.user  authorId 
    body.authorId = req.user.userId;
    return this.postsService.createPost(body);
  }

  // ✅ Anyone authenticated can view all posts
  @UseGuards(AuthGuard('jwt'))
  @Get()
  getAllPosts() {
    return this.postsService.getAllPosts();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  getSinglePost(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.getSinglePost(id);
  }

  // ✅ Only ADMIN/SUPER_ADMIN can update
  @UseGuards(AuthGuard('jwt'), new RolesAuthGuard(['ADMIN', 'SUPER_ADMIN']))
  @Patch(':id')
  updatePost(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdatePostDto,
  ) {
    return this.postsService.updatePost(id, body);
  }

  // ✅ Only ADMIN/SUPER_ADMIN can delete
  @UseGuards(AuthGuard('jwt'), new RolesAuthGuard(['ADMIN', 'SUPER_ADMIN']))
  @Delete(':id')
  deletePost(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.deletePost(id);
  }
}
