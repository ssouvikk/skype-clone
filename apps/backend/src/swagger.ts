// Swagger (OpenAPI) bootstrap helper
import { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export function setupSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle("Skype Clone API")
    .setDescription("OpenAPI docs for the backend")
    .setVersion("0.1.0")
    .addBearerAuth({ type: "http", scheme: "bearer", bearerFormat: "JWT" }, "JWT")
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("/docs", app, document, {
    jsonDocumentUrl: "/docs/json",
    swaggerOptions: { persistAuthorization: true }
  });
}
