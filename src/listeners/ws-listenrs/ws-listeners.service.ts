import { Context, OnWs } from '@neoryssy/necord';
import { Injectable } from '@nestjs/common';
import { GatewayDispatchEvents } from 'discord.js';
import { PlayerService } from 'src/player/player.service';

@Injectable()
export class WsListenersService {
  constructor(private playerService: PlayerService) {}

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  @OnWs(GatewayDispatchEvents.VoiceStateUpdate)
  voiceStateUpdate(@Context() [data]: [unknown, number]) {
    this.playerService.listenEvent({
      t: GatewayDispatchEvents.VoiceStateUpdate,
      d: data,
    });
  }

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  @OnWs(GatewayDispatchEvents.VoiceServerUpdate)
  VoiceServerUpdate(@Context() [data]: [unknown, number]) {
    this.playerService.listenEvent({
      t: GatewayDispatchEvents.VoiceServerUpdate,
      d: data,
    });
  }
}
