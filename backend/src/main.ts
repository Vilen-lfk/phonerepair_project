import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"
import { BadRequestException, ClassSerializerInterceptor, ValidationPipe } from "@nestjs/common"
import { Reflector } from "@nestjs/core"
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger"








async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true })

  //app.setGlobalPrefix("api") //только что добавил 18:40 13 января 2026

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
      exceptionFactory: (errors) => {
        const messages = errors.map((error) => {
          const constraints = error.constraints
          if (constraints) {
            return Object.values(constraints).join(", ")
          }
          return `${error.property} имеет неверное значение`
        })
        return new BadRequestException(messages.join("; "))
      },
    }),
  )

  const reflector = app.get(Reflector)
  app.useGlobalInterceptors(new ClassSerializerInterceptor(reflector))

  const config = new DocumentBuilder().setTitle("Phone Repair API").setVersion("1.0").addBearerAuth().build()
  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup("docs", app, document)

  await app.listen(process.env.PORT ?? 3000, "0.0.0.0")

}
bootstrap()
