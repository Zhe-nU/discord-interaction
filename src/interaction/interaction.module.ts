import { Module } from '@nestjs/common';
import { DiscordModule } from 'src/discord/discord.module';
import { InteractionController } from './interaction.controller';
import { InteractionService } from './interaction.service';

@Module({
  imports: [DiscordModule],
  controllers: [InteractionController],
  providers: [InteractionService],
})
export class InteractionModule {}
