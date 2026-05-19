import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class NotificationController {
  @EventPattern('user.welcome')
  handleWelcome(@Payload() payload: any) {
    console.log('Kafka Event Received:', payload);

    console.log(`📩 Welcome message sent to ${payload.username} (${payload.email})`);

    return { success: true };
  }
}