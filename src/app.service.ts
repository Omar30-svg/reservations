import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'yee mchina f lil ... heeee  !';
  }
  getHealth(): { status: string; code: number } {
    return { status: 'healthy ', code : 200 };
  }
}
  