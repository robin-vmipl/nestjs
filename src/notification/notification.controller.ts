import { Controller } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';

@Controller()
export class NotificationController {
  @EventPattern('user.welcome')
  handleWelcome(data: any) {
    console.log(
      `📩 Welcome message sent to ${data.username} (${data.email})`,
    );
  }
}