import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { RmqConfigService } from 'src/config/rmq-config/rmq-config.service';
import { PlayerService } from './player.service';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: 'PLAYER_SERVICE',
        inject: [RmqConfigService],
        useFactory: (rmqConfigService: RmqConfigService) => ({
          transport: Transport.RMQ,
          options: {
            urls: [rmqConfigService.RmqUrl()],
            queue: 'player_queue',
            queueOptions: {
              durable: false,
            },
          },
        }),
      },
    ]),
  ],
  providers: [PlayerService],
  exports: [PlayerService],
})
export class PlayerModule {}
