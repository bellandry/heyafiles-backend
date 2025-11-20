import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FilesController } from './files.controller';
import { FilesGateway } from './files.gateway';
import { FilesService } from './files.service';
import { FileItem, FileSchema } from './schema/file.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: FileItem.name, schema: FileSchema }]),
  ],
  controllers: [FilesController],
  providers: [FilesService, FilesGateway],
})
export class FilesModule {}
