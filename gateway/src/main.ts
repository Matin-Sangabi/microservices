import { NestFactory } from "@nestjs/core";
import { GatewayModule } from "./gateway.module";
import { SwaggerConfigInit } from "./config/swagger.config";
async function bootstrap() {
  const app = await NestFactory.create(GatewayModule);
  SwaggerConfigInit(app);
  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
