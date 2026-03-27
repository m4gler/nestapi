import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { ExpressAdapter } from "@nestjs/platform-express";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import express from "express";
import { AppModule } from "../src/app.module";

const expressApp = express();
let isInitialized = false;

async function initializeApp() {
  const app = await NestFactory.create(
    AppModule,
    new ExpressAdapter(expressApp),
    {
      logger: ["error", "warn", "log"],
    },
  );

  app.setGlobalPrefix("api/v1");
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle("Omapi")
    .setDescription("Swagger for the Omapi NestJS shop API")
    .setVersion("1.0")
    .build();

  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup("docs", app, swaggerDocument, {
    useGlobalPrefix: true,
  });

  await app.init();
  isInitialized = true;
}

export default async function handler(
  req: express.Request,
  res: express.Response,
): Promise<void> {
  if (!isInitialized) {
    await initializeApp();
  }

  expressApp(req, res);
}
