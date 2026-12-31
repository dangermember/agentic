import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { AgentsService } from './agents.service';

@Controller('agents')
export class AgentsController {
    constructor(private readonly agentsService: AgentsService) {}

    @Post("chat")
    async runAgent(@Body() body: { message: string }): Promise<any> {
        if(typeof body.message !== 'string'||body.message.trim() === '') {
            throw new BadRequestException("Message is required and must be a non-empty string.");
        }
        return this.agentsService.run(body.message);
    }
}
