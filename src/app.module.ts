import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import Joi from 'joi';
import { DiscordConfigModule } from './config/discord-config/discord-config.module';
import { RmqConfigModule } from './config/rmq-config/rmq-config.module';
import { DiscordModule } from './discord/discord.module';
import { InteractionModule } from './interaction/interaction.module';
import { PlayerModule } from './player/player.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.secrets/.env',
      isGlobal: true,
      validationSchema: Joi.object({
        DISCORD_CLIENT_ID: Joi.string().required(),
        DISCORD_DEVELOPMENT_GUILD_ID: Joi.string().required(),
        DISCORD_TOKEN: Joi.string().required(),
        RMQ_URL: Joi.string().required(),
      }),
    }),
    DiscordModule,
    DiscordConfigModule,
    InteractionModule,
    PlayerModule,
    RmqConfigModule,
  ],
})
export class AppModule {}
