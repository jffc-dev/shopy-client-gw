import { Controller, Inject, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { NATS_SERVICE } from 'src/config';

@Controller('auth')
export class AuthController {
  constructor(@Inject(NATS_SERVICE) private readonly natsClient: ClientProxy) {}

  @Post('register')
  register() {
    return this.natsClient.send('register_user', {});
  }

  @Post('login')
  login() {
    return this.natsClient.send('login_user', {});
  }

  @Post('verify')
  verify() {
    return this.natsClient.send('verify_user', {});
  }
}
