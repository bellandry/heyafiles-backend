import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { FileItem } from './schema/file.schema';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class FilesGateway {
  @WebSocketServer()
  server: Server;

  // Notify for new file
  notifyFileAdded(file: FileItem) {
    this.server.emit('file_added', file);
  }

  // Notify for deleted file
  notifyFileDeleted(id: string) {
    this.server.emit('file_deleted', id);
  }
}
