import { Controller, Get, Res } from "@nestjs/common";
import { FastifyReply } from "fastify";
import * as client from "prom-client";

// Collect default process metrics
client.collectDefaultMetrics();

@Controller()
export class MetricsController {
  @Get("/metrics")
  async metrics(@Res() reply: FastifyReply) {
    const body = await client.register.metrics();
    reply.header("Content-Type", client.register.contentType).send(body);
  }
}
