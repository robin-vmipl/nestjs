import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class NotificationController {
  @EventPattern('user.welcome')
  handleWelcome(@Payload() payload: any) {
    console.log('Kafka Event Received:', payload);

    console.log(
      `📩 Welcome message sent to ${payload.username} (${payload.email})`,
    );
  }

  @EventPattern('order.created')
  handleOrderCreated(@Payload() payload: any) {
    console.log('NOTIFICATION RECEIVED ORDER EVENT:', payload);

    console.log(
      `📩 Order confirmation sent to userId=${payload.userId} for orderId=${payload.orderId}`,
    );
  }
}