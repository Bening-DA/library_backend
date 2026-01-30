import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get(`hi`)
  getHello(): string {
    return this.appService.getHello();
  }
  @Get(`wlc`)
  hi(): string {
    return this.appService.hai();
  }
  @Get(`tambah`)
  tambah(): number {
    return this.appService.tambah(2122, 1);
  }
}