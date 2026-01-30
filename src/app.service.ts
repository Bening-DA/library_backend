import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'aku nimas';
  }
  hai(): string {
  return 'Welcome to Library API';
}
  tambah(a: number, b: number): number{
    return a+b;
  }
}

