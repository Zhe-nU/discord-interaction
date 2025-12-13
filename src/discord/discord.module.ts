import { NecordModule } from '@neoryssy/necord';
import { Module } from '@nestjs/common';
import { IntentsBitField } from 'discord.js';
import { DiscordConfigService } from 'src/config/discord-config/discord-config.service';
import { ClientListenersModule } from 'src/listeners/client-listeners/client-listeners.module';
import { WsListenersModule } from 'src/listeners/ws-listenrs/ws-listeners.module';
import { MusicCommandsModule } from 'src/music-commands/music-commands.module';
import { DiscordService } from './discord.service';

@Module({
  imports: [
    NecordModule.forRootAsync({
      imports: [ClientListenersModule, MusicCommandsModule, WsListenersModule],
      inject: [DiscordConfigService],
      useFactory: (config: DiscordConfigService) => ({
        token: config.token,
        intents: [
          IntentsBitField.Flags.Guilds,
          IntentsBitField.Flags.GuildVoiceStates,
        ],
        development: [config.devGuildId],
      }),
    }),
  ],
  providers: [DiscordService],
  exports: [DiscordService],
})
export class DiscordModule {}
