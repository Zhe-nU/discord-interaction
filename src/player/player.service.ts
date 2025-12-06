import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class PlayerService {
  constructor(@Inject('PLAYER_SERVICE') private playerClient: ClientProxy) {}

  joinChannel(guildId: string, channelId: string, userId: string) {
    const payload = {
      guildId,
      channelId,
      userId,
    };
    return this.playerClient.emit({ cmd: 'joinChannel' }, payload);
  }

  listenEvent(payload: any) {
    return this.playerClient.emit({ cmd: 'listenEvent' }, payload);
  }

  playMusic(guildId: string, query: string, userId: string) {
    const payload = {
      action: 'play',
      guildId,
      query,
      userId,
    };
    return this.playerClient.emit('player_queue', payload);
  }

  pauseMusic(guildId: string, userId: string) {
    const payload = {
      action: 'pause',
      guildId,
      userId,
    };
    return this.playerClient.emit('player_queue', payload);
  }

  resumeMusic(guildId: string, userId: string) {
    const payload = {
      action: 'resume',
      guildId,
      userId,
    };
    return this.playerClient.emit('player_queue', payload);
  }

  stopMusic(guildId: string, userId: string) {
    const payload = {
      action: 'stop',
      guildId,
      userId,
    };
    return this.playerClient.emit('player_queue', payload);
  }

  skipMusic(guildId: string, userId: string) {
    const payload = {
      action: 'skip',
      guildId,
      userId,
    };
    return this.playerClient.emit('player_queue', payload);
  }

  leaveChannel(guildId: string, userId: string) {
    const payload = {
      action: 'leave',
      guildId,
      userId,
    };
    return this.playerClient.emit('player_queue', payload);
  }
}
