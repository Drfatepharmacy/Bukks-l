import { Injectable } from '@nestjs/common';

@Injectable()
export class ImageService {
  async uploadImage(file: any): Promise<string> {
    // Mock implementation
    console.log('Mock uploading image...');
    return 'https://via.placeholder.com/300';
  }
}
