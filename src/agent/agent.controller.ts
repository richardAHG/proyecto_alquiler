import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AgentService } from './agent.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';
import { ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { TipoAutorizacionEnum } from 'src/common/enums/swagger.enum';
import { GlobalRolEnum } from 'src/helper/enums/global_rol.enum';
import { HelperService } from 'src/helper/services/helper.service';

@Controller('agent')
@UseGuards(JwtAuthGuard)
export class AgentController {
  constructor(private readonly _service: AgentService) {}
  @Get('cliente')
  @ApiBearerAuth(TipoAutorizacionEnum.JWT_AUTH)
  @ApiResponse({
    status: 200,
    description: 'Lista de productos más baratos y disponibles',
    content: {
      'application/json': {
        examples: {
          ejemplo_exitoso: {
            summary:
              'Brindame el listado de los productos mas baratos y disponibles',
            value: [
              {
                producto: 'Equipo1',
                precio: '1',
                stock_disponible: 2,
                categoria: 'Categoria1',
              },
              {
                producto: 'Equipo2',
                precio: '2',
                stock_disponible: 5,
                categoria: 'Categoria1',
              },
              {
                producto: 'Equipo3',
                precio: '12',
                stock_disponible: 2,
                categoria: 'Categoria2',
              },
            ],
          },
          ejemplo_2: {
            summary: 'Brindame el listado de los productos mas nuevos',
            value: [
              {
                producto: 'Equipo2',
                precio: '12',
                stock_disponible: 0,
                creado_en: '2025-11-06T03:04:16.813Z',
                categoria: 'Categoria1',
              },
              {
                producto: 'Equipo1',
                precio: '12',
                stock_disponible: 2,
                creado_en: '2025-11-06T02:52:08.324Z',
                categoria: 'Categoria1',
              },
              {
                producto: 'Equipo1',
                precio: '1',
                stock_disponible: 2,
                creado_en: '2025-11-06T02:52:08.324Z',
                categoria: 'Categoria1',
              },
              {
                producto: 'Equipo1',
                precio: '2',
                stock_disponible: 5,
                creado_en: '2025-11-06T02:52:08.324Z',
                categoria: 'Categoria1',
              },
              {
                producto: 'Equipo1',
                precio: '40',
                stock_disponible: 0,
                creado_en: '2025-11-06T02:52:08.324Z',
                categoria: 'Categoria1',
              },
            ],
          },
        },
      },
    },
  })
  consultarCliente(@GetUser() user: IUserJWT, @Query('prompt') prompt: string) {
    return this._service.executeAgentCliente(prompt, user.id);
  }
  @Get('admin')
  @ApiBearerAuth(TipoAutorizacionEnum.JWT_AUTH)
  @ApiResponse({
    status: 200,
    description: 'Lista de productos más baratos y disponibles',
    content: {
      'application/json': {
        examples: {
          ejemplo_exitoso: {
            summary: 'dame el listado de los productos mas alquilados',
            value: [
              {
                producto: 'Equipo1',
                total_rentado: 10,
              },
            ],
          },
          ejemplo_2: {
            summary:
              'dame el listado de productos que generaron mayor pérdida, porque estuvieron en mantenimiento',
            value: [
              {
                producto: 'Equipo1',
                perdida_total: 60,
              },
            ],
          },
          ejemplo_3: {
            summary:
              'dame el listado de clientes que no han retornado sus alquileres o pasaron la fecha limite de devolucion',
            value: [
              {
                cliente: 'ASD  ',
                morosidad_count: 2,
                total_moroso: 120,
              },
            ],
          },
          ejemplo_4: {
            summary: 'Cuanto es lo RECAUDADO TOTAL de los alquileres generados',
            value: [
              {
                recaudado_total: 120,
              },
            ],
          },
          ejemplo_5: {
            summary:
              'Dame el listado de clientes que no han realizado alquileres hasta la fecha de hoy',
            value: [
              {
                nombre: 'prueba',
                apellido_paterno: null,
                apellido_materno: null,
                correo: null,
              },
              {
                nombre: 'administrador',
                apellido_paterno: null,
                apellido_materno: null,
                correo: null,
              },
              {
                nombre: 'Prueba',
                apellido_paterno: null,
                apellido_materno: null,
                correo: null,
              },
              {
                nombre: 'prueba',
                apellido_paterno: null,
                apellido_materno: null,
                correo: null,
              },
            ],
          },
        },
      },
    },
  })
  consultarAdmin(@GetUser() user: IUserJWT, @Query('prompt') prompt: string) {
    const roles = [GlobalRolEnum.ADMINISTRADOR];
    HelperService.validateEndpoint(roles, user);
    return this._service.executeAgentAdmin(prompt);
  }
}
