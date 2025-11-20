import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, now } from 'mongoose';
import { UTApi } from 'uploadthing/server';
import { CreateFileDto } from './dto/create-file.dto';
import { FilesGateway } from './files.gateway';
import { FileDoc, FileItem } from './schema/file.schema';

interface MulterFile extends Express.Multer.File {
  buffer: Buffer;
  originalname: string;
  mimetype: string;
}

@Injectable()
export class FilesService {
  private utapi = new UTApi();

  constructor(
    @InjectModel(FileItem.name) private fileModel: Model<FileDoc>,
    private filesGateway: FilesGateway,
  ) {}

  async create(
    createFileDto: CreateFileDto,
    file: Express.Multer.File,
  ): Promise<FileItem> {
    // Ensure file exists
    if (!file) {
      throw new InternalServerErrorException('File is required');
    }

    // Cast to our interface with known properties
    const typedFile = file as MulterFile;

    // Validate required properties
    if (!typedFile.buffer || !typedFile.originalname || !typedFile.mimetype) {
      throw new InternalServerErrorException('Invalid file data provided');
    }

    // Convert buffer to Uint8Array for File constructor
    const fileArray = new Uint8Array(typedFile.buffer);

    // Convert file to standard object for API
    const fileObj = new File([fileArray], typedFile.originalname, {
      type: typedFile.mimetype,
    });

    //upload to uploadthing
    const response = await this.utapi.uploadFiles([fileObj]);

    if (response[0].error) {
      throw new InternalServerErrorException(
        'Upload failed with : ' + response[0].error.message,
      );
    }

    const { ufsUrl, key } = response[0].data;

    //Save data in database
    const newDoc = new this.fileModel({
      ...createFileDto,
      imageUrl: ufsUrl,
      fileKey: key,
      createdAt: now(),
    });
    const savedDoc = await newDoc.save();

    // Send realtime notification
    this.filesGateway.notifyFileAdded(savedDoc);
    return savedDoc;
  }

  findAll(): Promise<FileItem[]> {
    return this.fileModel.find().sort({ createdAt: -1 }).exec();
  }

  findOne(id: string): Promise<FileItem | null> {
    return this.fileModel.findById(id).exec();
  }

  async remove(id: string) {
    const obj = await this.fileModel.findById(id);
    if (!obj) throw new NotFoundException('File not found');

    // Delete file from uploadThing
    if (obj.fileKey) {
      await this.utapi.deleteFiles(obj.fileKey);
    }

    // Delete file data in database
    const result = this.fileModel.findByIdAndDelete(id).exec();

    // Send realtime notification
    this.filesGateway.notifyFileDeleted(id);

    return result;
  }
}
