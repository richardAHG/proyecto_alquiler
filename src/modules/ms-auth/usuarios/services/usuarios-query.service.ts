import { BadRequestException, Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma';
import { PrismaService } from 'src/prisma/prisma.service';
import { IUsuarioEntity } from '../interfaces';

@Injectable()
export class UsuariosQueryService {
  private ownerName = UsuariosQueryService.name;
  constructor(private readonly _entityManager: PrismaService) {
    // this._logger.assignedOwnerName(this.ownerName);
  }

  async validarCorreoPorRol(
    correo: string,
    rol_id: number,
  ): Promise<IUsuarioEntity> {
    const response: IUsuarioEntity[] = await this._entityManager
      .$queryRaw(Prisma.sql`
      SELECT usu.*
      FROM auth.usuarios usu
      INNER JOIN auth.persona_rol pr
        ON usu.fk_persona_id = pr.fk_persona_id
          and pr.activo = true
          AND pr.estado = true
      where upper(usu.usuario) = upper(${correo})
        and usu.estado = true
        and usu.activo = true
        and pr.fk_rol_id = ${rol_id}
    `);
    const data = response?.[0] || null;
    return data;
  }
}
