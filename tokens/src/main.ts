/* eslint-disable @typescript-eslint/no-floating-promises */
import { NestFactory } from "@nestjs/core";
import { Transport } from "@nestjs/microservices";
import { TokenModule } from "./token.module";
async function bootstrap() {
  const app = await NestFactory.createMicroservice(TokenModule, {
    transport: Transport.TCP,
    options: {
      host: "0.0.0.0", // 127.0.0.1 or localhost can cause issues in some environments, using
      port: 4002,
    },
  });

  await app.listen();
}
bootstrap();
