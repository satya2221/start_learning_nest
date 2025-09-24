import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .setTitle('Inventory API')
    .setDescription('API documentation for the Inventory Management system')
    .setVersion('1.0')
    .addTag('products')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, //Ketika FE ngirim field didluar DTO maka akan dihapus
    forbidNonWhitelisted: true, // Ketika FE ngirim field diluar DTO maka akan lngsung badrequest
    transform: true, //Auto transform dari string ke number misalnya
  }));

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT'); 
  await app.listen(port ?? 3000);
}
bootstrap();
