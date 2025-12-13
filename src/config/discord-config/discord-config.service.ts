import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class DiscordConfigService {
  constructor(private configService: ConfigService) {}

  get clientId() {
    return this.configService.get<string>('DISCORD_CLIENT_ID') || '';
  }

  get devGuildId() {
    return this.configService.get<string>('DISCORD_DEVELOPMENT_GUILD_ID') || '';
  }

  get token() {
    return this.configService.get<string>('DISCORD_TOKEN') || '';
  }
}
