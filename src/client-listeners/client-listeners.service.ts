import type { ContextOf } from '@neoryssy/necord';
import { Context, On, Once } from '@neoryssy/necord';
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class ClientListenersService {
  private readonly logger = new Logger(ClientListenersService.name);

  @Once('clientReady')
  clientReady(@Context() [client]: ContextOf<'clientReady'>) {
    this.logger.log(`Bot logged in as ${client.user.username}`);
  }

  @On('warn')
  public warn(@Context() [message]: ContextOf<'warn'>) {
    this.logger.warn(message);
  }
}
