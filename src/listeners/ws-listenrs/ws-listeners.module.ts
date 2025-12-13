import { Module } from '@nestjs/common';
import { PlayerModule } from 'src/player/player.module';
import { WsListenersService } from './ws-listeners.service';

@Module({
  imports: [PlayerModule],
  providers: [WsListenersService],
  exports: [WsListenersService],
})
export class WsListenersModule {}
