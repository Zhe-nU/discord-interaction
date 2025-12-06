import { Module } from '@nestjs/common';
import { PlayerModule } from 'src/player/player.module';
import { MusicCommands } from './music-commands';

@Module({
  imports: [PlayerModule],
  providers: [MusicCommands],
  exports: [MusicCommands],
})
export class MusicCommandsModule {}
