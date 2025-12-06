import { Injectable } from '@nestjs/common';
import { Client } from 'discord.js';

@Injectable()
export class DiscordService {
  constructor(private readonly client: Client) {}

  sendMessage(payload: unknown) {
    this.client.ws.shards.get(0)?.send(payload);
  }
}
