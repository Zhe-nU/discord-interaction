import { Injectable } from '@nestjs/common';
import { DiscordService } from 'src/discord/discord.service';

@Injectable()
export class InteractionService {
  constructor(private discordService: DiscordService) {}

  sendPacket(payload: unknown) {
    this.discordService.sendMessage(payload);
  }
}
