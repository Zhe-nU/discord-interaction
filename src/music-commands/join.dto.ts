import { ChannelOption } from '@neoryssy/necord';
import { ChannelType, GuildChannel } from 'discord.js';

export class JoinDto {
  @ChannelOption({
    name: 'channel',
    description: 'The voice channel to join',
    required: true,
    channel_types: [ChannelType.GuildVoice],
  })
  channel: GuildChannel;
}
