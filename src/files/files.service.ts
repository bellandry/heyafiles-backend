import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateFileDto } from './dto/create-file.dto';
import { FileDoc, FileItem } from './schema/file.schema';

@Injectable()
export class FilesService {
  constructor(@InjectModel(FileItem.name) private fileModel: Model<FileDoc>) {}

  create(createFileDto: CreateFileDto, imageUrl: string): Promise<FileItem> {
    const newDoc = new this.fileModel({
      ...createFileDto,
      imageUrl: imageUrl,
    });
    return newDoc.save();
  }

  findAll(): Promise<FileItem[]> {
    return this.fileModel.find().exec();
  }

  findOne(id: number): Promise<FileItem | null> {
    return this.fileModel.findById(id).exec();
  }

  remove(id: number) {
    return this.fileModel.findByIdAndDelete(id).exec();
  }
}
