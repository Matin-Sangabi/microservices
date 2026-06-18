import { INestApplication } from '@nestjs/common';
import {
  DocumentBuilder,
  SwaggerCustomOptions,
  SwaggerModule,
} from '@nestjs/swagger';

const APP_NAME = 'Gateway Service';

export function SwaggerConfigInit(app: INestApplication): void {
  const document = new DocumentBuilder()
    .setTitle(APP_NAME)
    .setDescription(`Api Lists for ${APP_NAME}`)
    .setVersion('v1.0.0')
    .addBearerAuth(SwaggerAuthConfig(), 'Authorization')
    .build();

  const swaggerDocument = SwaggerModule.createDocument(app, document, {
    deepScanRoutes: true,
  });

  const customOption: SwaggerCustomOptions = {
    swaggerOptions: {
      persistAuthorization: true,
    },
    customSiteTitle: `${APP_NAME} Api docs`,
  };
  SwaggerModule.setup('/api-docs', app, swaggerDocument, customOption);
}

function SwaggerAuthConfig() {
  return {
    type: 'http' as const,
    bearerFormat: 'JWT',
    in: 'header' as const,
    scheme: 'bearer',
  };
}
