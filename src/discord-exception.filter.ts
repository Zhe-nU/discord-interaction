import { type ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { SentryExceptionCaptured } from '@sentry/nestjs';
import { BaseInteraction, ChatInputCommandInteraction } from 'discord.js';

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  @SentryExceptionCaptured()
  async catch(exception: Error, host: ArgumentsHost) {
    console.error(exception);

    const [[interaction]] = host.getArgs<[[BaseInteraction]]>();

    const message = 'Произошла ошибка при выполнении команды';

    if (interaction instanceof ChatInputCommandInteraction) {
      if (interaction.replied || interaction.deferred) {
        await interaction.editReply({
          content: `❌ ${message}`,
        });
      } else {
        await interaction.reply({
          content: `❌ ${message}`,
          ephemeral: true,
        });
      }
    }
  }
}
