import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.setGlobalPrefix('api');

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.MQTT,
    options: {
      url: process.env.MQTT_URL || 'mqtt://localhost:1883',
      clientId: 'nest-water-monitor-' + Math.random().toString(16).slice(2),
      username: process.env.MQTT_USER, // опційно
      password: process.env.MQTT_PASS, // опційно
    },
  });

  await app.startAllMicroservices();
  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);
  console.log(`HTTP listening on http://localhost:${port}/api`);
}
bootstrap();
