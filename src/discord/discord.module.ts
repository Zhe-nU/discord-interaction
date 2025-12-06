import { NecordModule } from '@neoryssy/necord';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { IntentsBitField } from 'discord.js';
import { ClientListenersModule } from 'src/client-listeners/client-listeners.module';
import { MusicCommandsModule } from 'src/music-commands/music-commands.module';
import { DiscordService } from './discord.service';

@Module({
  imports: [
    NecordModule.forRootAsync({
      imports: [ConfigModule, ClientListenersModule, MusicCommandsModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        token: config.getOrThrow<string>('DISCORD_TOKEN'),
        intents: [
          IntentsBitField.Flags.Guilds,
          IntentsBitField.Flags.GuildVoiceStates,
        ],
        development: [
          config.getOrThrow<string>('DISCORD_DEVELOPMENT_GUILD_ID'),
        ],
      }),
    }),
  ],
  providers: [DiscordService],
  exports: [DiscordService],
})
export class DiscordModule {}
