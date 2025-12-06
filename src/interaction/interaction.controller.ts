import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { InteractionService } from './interaction.service';

@Controller('interaction')
export class InteractionController {
  constructor(private readonly interactionService: InteractionService) {}

  @MessagePattern({ cmd: 'sendPacket' })
  sendPacket(payload: unknown) {
    this.interactionService.sendPacket(payload);
  }
}
