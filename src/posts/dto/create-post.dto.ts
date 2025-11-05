import { ApiProperty } from "@nestjs/swagger";
import {
    ArrayNotEmpty,
    IsArray,
    IsBoolean,
    IsInt,
    IsOptional,
    IsString,
} from "class-validator";

export class CreatePostDto {
    @ApiProperty({
        example: "Building a Fullstack App with NestJS and Prisma",
        description: "Title of the post",
    })
    @IsString()
    title: string;

    @ApiProperty({
        example: "In this post, we will explore how to use Prisma ORM with NestJS.",
        description: "Main content of the post",
    })
    @IsString()
    content: string;

    @ApiProperty({
        example: "https://example.com/post-thumbnail.png",
        description: "Optional thumbnail image URL",
        required: false,
    })
    @IsOptional()
    @IsString()
    thumbnail?: string;

    @ApiProperty({
        example: false,
        description: "Whether this post is featured or not",
        required: false,
        default: false,
    })
    @IsOptional()
    @IsBoolean()
    isFeatured?: boolean = false;

    @ApiProperty({
        example: ["nestjs", "prisma", "backend"],
        description: "Array of tags for the post (must not be empty)",
        isArray: true,
    })
    @IsArray()
    @ArrayNotEmpty()
    @IsString({ each: true })
    tags: string[];

    @ApiProperty({
        example: 0,
        description: "Total view count (default is 0)",
        required: false,
        default: 0,
    })
    @IsOptional()
    @IsInt()
    views?: number = 0;

    @ApiProperty({
        example: 1,
        description: "Author ID (must be a valid user ID)",
    })
    @IsInt()
    authorId: number;
}
