import type { SlashCommandContext } from '@neoryssy/necord';
import { Context, Options, SlashCommand } from '@neoryssy/necord';
import { Inject, Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { PlayerService } from 'src/player/player.service';
import { JoinDto } from './join.dto';

@Injectable()
export class MusicCommands {
  constructor(@Inject(PlayerService) private playerService: PlayerService) {}

  @SlashCommand({
    name: 'join',
    description: 'Join the voice channel you are in',
  })
  async join(
    @Context() [interaction]: SlashCommandContext,
    @Options() { channel }: JoinDto,
  ) {
    await interaction.reply({
      content: 'Joining your voice channel...',
      ephemeral: true,
    });

    const { guildId, user } = interaction;
    await firstValueFrom(
      this.playerService.joinChannel(guildId!, channel.id, user.id),
    );

    await interaction.editReply({ content: 'Joined your voice channel!' });
  }
}
