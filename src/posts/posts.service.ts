import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
    constructor(private prisma: PrismaService) { }

    // create post
    async createPost(data: CreatePostDto) {
        return this.prisma.post.create({ data })
    }

    // get all posts
    async getAllPosts() {
        return this.prisma.post.findMany({
            include: {
                author: true
            }
        })
    }

    // get single post
    async getSinglePost(id: number) {
        return this.prisma.post.findUnique({
            where: { id },
            include: {
                author: {
                    select: {
                        name: true,
                        email: true,
                        picture: true
                    }
                }
            }
        })
    }

    // update post
    async updatePost(id: number, data: UpdatePostDto) {
        return this.prisma.post.update({
            where: { id },
            data
        })
    }

    // delete post
    async deletePost(id: number) {
        return this.prisma.post.delete({
            where: { id }
        })
    }
}
