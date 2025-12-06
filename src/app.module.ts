import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import Joi from 'joi';
import { DiscordModule } from './discord/discord.module';
import { InteractionModule } from './interaction/interaction.module';
import { PlayerModule } from './player/player.module';
import { RmqConfigModule } from './rmq-config/rmq-config.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      validationSchema: Joi.object({
        DISCORD_TOKEN: Joi.string().required(),
        DISCORD_DEVELOPMENT_GUILD_ID: Joi.string().required(),
      }),
    }),
    DiscordModule,
    InteractionModule,
    PlayerModule,
    RmqConfigModule,
  ],
})
export class AppModule {}
