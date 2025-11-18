import { BadRequestException, Injectable, OnModuleInit } from '@nestjs/common';
import { Agent, run, setDefaultOpenAIKey } from '@openai/agents';
import * as path from 'path';
import * as fs from 'fs';
import { PrismaService } from 'src/prisma/prisma.service';

const schemaPath = path.resolve(process.cwd(), 'schema.sql');
const schemaText = fs.readFileSync(schemaPath, 'utf-8');

const schemaClientePath = path.resolve(process.cwd(), 'schema-cliente.sql');
const schemaClienteText = fs.readFileSync(schemaClientePath, 'utf-8');

@Injectable()
export class AgentService implements OnModuleInit {
  agenteCliente: Agent;
  agenteAdmin: Agent;
  constructor(private readonly prismaService: PrismaService) {}
  onModuleInit() {
    // this.createAgente();
  }

  async createAgente() {
    setDefaultOpenAIKey(process.env.OPENAI_API_KEY || '');
    this.agenteAdmin = new Agent({
      name: 'Agente de Admin',
      instructions: `atiende la Solicitud del usuario: Genera una única consulta SQL (postgresql) para esta solicitud, 
      SOLO devuelve la consulta SQL.
      Eres un generador experto de consultas MySQL. 
      Este es el esquema de base de datos que debes usar:\n\n${schemaText}\n\n
      Genera únicamente la consulta SQL, sin explicaciones ni formato adicional.
        REGLAS: 
        - Evita usar el ID en el SELECT
        - CONVIERTE TODOS LOS BigInt A INTEGER usando ::integer o CAST()
        - Para SUM() y COUNT() usa: SUM(...)::integer o CAST(COUNT(*) AS integer)
        Importante: Valida que la sintaxis de la consulta SQL sea correcta, 
          al hablar de morosidad nos referimos a que la fecha_resolucion es nula o mayor a la fecha de devolucion,
          `,
      // al mencionar algo relacionado a whatsapp retonar generado esto https://api.whatsapp.com/send?phone=#celular&text=#contenido
      model: process.env.OPENAI_API_MODEL,
      tools: [], // Aquí puedes registrar las herramientas que desees usar
      mcpServers: [], // Aquí puedes registrar los MCP Servers que desees usar
    });
  }

  async createAgenteCliente(user_id: number) {
    setDefaultOpenAIKey(process.env.OPENAI_API_KEY || '');
    this.agenteCliente = new Agent({
      name: 'Agente de Cliente',
      instructions: `atiende la Solicitud del usuario: Genera una única consulta SQL (postgresql) para esta solicitud, 
      SOLO devuelve la consulta SQL.
      Eres un generador experto de consultas MySQL. 
      Este es el esquema de base de datos que debes usar:\n\n${schemaClienteText}\n\n
      Genera únicamente la consulta SQL, sin explicaciones ni formato adicional.
        REGLAS: 
        - Evita usar el ID en el SELECT
        Importante: Valida que la sintaxis de la consulta SQL sea correcta,
          además todo lo que respecta a "alquiler" en las consultas generadas vincular este fk_persona_id: ${user_id}
      `,
      model: process.env.OPENAI_API_MODEL,
      tools: [], // Aquí puedes registrar las herramientas que desees usar
      mcpServers: [], // Aquí puedes registrar los MCP Servers que desees usar
    });
  }

  async guardial() {
    setDefaultOpenAIKey(process.env.OPENAI_API_KEY || '');
    this.agenteAdmin = new Agent({
      name: 'Agente de Admins',
      instructions: `Solo debes responder a preguntas referentes `,
      model: process.env.OPENAI_API_MODEL,
      tools: [], // Aquí puedes registrar las herramientas que desees usar
      mcpServers: [], // Aquí puedes registrar los MCP Servers que desees usar
    });
  }

  async executeAgentAdmin(promptRequest: string) {
    await this.createAgente();
    const result = await run(this.agenteAdmin, promptRequest);
    if (!result.finalOutput) {
      throw new BadRequestException(
        'No se pudo obtener una respuesta sql valida del agente',
      );
    }

    // limpiar sql
    const sqlValid = await this.cleanSentenceSql(result.finalOutput);
    console.log(result.finalOutput);
    console.log('SQL Generada:', sqlValid);
    // validar sql seguro (solo SELECT)
    const isSafe = this.isSafeSqlQuery(sqlValid);
    if (!isSafe) {
      throw new BadRequestException(
        'La consulta SQL generada no es segura. Solo se permiten consultas SELECT.',
      );
    }

    // ejecutar consulta sql
    const response = await this.prismaService.$queryRawUnsafe(sqlValid);
    // const response = await this.prismaService.$queryRaw(
    //   Prisma.sql`${sqlValid}`, // Ejecuta la consulta
    // );
    console.log('Response SQL:', response);
    return response || [];
  }

  async executeAgentCliente(promptRequest: string, user_id: number) {
    await this.createAgenteCliente(user_id);
    const result = await run(this.agenteCliente, promptRequest);
    if (!result.finalOutput) {
      throw new BadRequestException(
        'No se pudo obtener una respuesta sql valida del agente',
      );
    }

    // limpiar sql
    const sqlValid = await this.cleanSentenceSql(result.finalOutput);
    console.log(result.finalOutput);
    console.log('SQL Generada:', sqlValid);
    // validar sql seguro (solo SELECT)
    const isSafe = this.isSafeSqlQuery(sqlValid);
    if (!isSafe) {
      throw new BadRequestException(
        'La consulta SQL generada no es segura. Solo se permiten consultas SELECT.',
      );
    }

    // ejecutar consulta sql
    const response = await this.prismaService.$queryRawUnsafe(sqlValid);
    // const response = await this.prismaService.$queryRaw(
    //   Prisma.sql`${sqlValid}`, // Ejecuta la consulta
    // );
    console.log('Response SQL:', response);
    return response || [];
  }

  async cleanSentenceSql(stringSql: string) {
    // Opción 2: Buscar y extraer solo la consulta SQL
    const sqlMatch = stringSql.match(
      /SELECT[\s\S]*?(?:WHERE|ORDER BY|GROUP BY|LIMIT|$)[\s\S]*?;/i,
    );

    if (sqlMatch) {
      return sqlMatch[0].trim();
    }

    // Opción 3: Si no encuentra el patrón, devolver el string original limpio
    return stringSql
      .replace(/^[^SELECT]*/i, '') // Eliminar todo antes del SELECT
      .replace(/[^;]*$/, '') // Eliminar todo después del ;
      .trim();
  }

  isSafeSqlQuery(query: string): boolean {
    const lowered = query.toLowerCase();

    // Lista de comandos que modifican/administran la base de datos (inseguros)
    const dangerousCommands =
      /\b(update|delete|insert|drop|alter|create|replace|truncate|grant|revoke|set|use|commit|rollback)\b/;

    // 1. DEBE comenzar con SELECT (ignorando espacios/paréntesis iniciales)
    const startsWithSelect = /^[\s\(]*select\b/.test(lowered);

    // 2. NO DEBE contener ningún comando peligroso
    const hasNoDangerousCommands = !dangerousCommands.test(lowered);

    // La consulta es segura si pasa ambas pruebas
    return startsWithSelect && hasNoDangerousCommands;
  }
}
