import { Injectable } from '@nestjs/common';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Injectable()
export class UploadService {
  getStorage() {
    return diskStorage({
      destination: './uploads',
      filename: (_, file, callback) => {
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
        callback(null, uniqueName + extname(file.originalname));
      },
    });
  }
}
