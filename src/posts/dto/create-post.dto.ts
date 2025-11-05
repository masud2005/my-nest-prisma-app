import { ArrayNotEmpty, IsArray, IsIn, IsInt, IsNumber, IsOptional, IsString } from "class-validator";


export class CreatePostDto {
    @IsString()
    title: string

    @IsString()
    content: string

    @IsOptional()
    @IsString()
    thumbnail: string

    @IsOptional()
    isFeatured?: boolean = false

    @IsArray()
    @ArrayNotEmpty()
    @IsString({ each: true })
    tags: string[]

    @IsOptional()
    @IsInt()
    views?: number = 0

    @IsInt()
    authorId: number
}