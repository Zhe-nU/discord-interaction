import { Module } from '@nestjs/common';
import { ClientListenersService } from './client-listeners.service';

@Module({
  providers: [ClientListenersService],
  exports: [ClientListenersService],
})
export class ClientListenersModule {}
