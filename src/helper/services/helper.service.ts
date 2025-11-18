import { ForbiddenException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { GlobalRolEnum } from '../enums/global_rol.enum';
import { IUserJWT } from 'src/common/interfaces/user-jwt.interface';

@Injectable()
export class HelperService {
  convertStringDate(dateStr?: string, timeStr?: string): Date | undefined {
    if (!dateStr) {
      return undefined; // o return new Date(); según tu necesidad
    }

    const [year, month, day] = dateStr.split('-').map(Number);
    const [hours, minutes, seconds] = timeStr
      ? timeStr.split(':').map(Number)
      : [0, 0, 0];
    return new Date(Date.UTC(year, month - 1, day, hours, minutes, seconds));
  }

  async encryptParameter(parametro: string) {
    const salt = await bcrypt.genSalt();
    return await bcrypt.hash(parametro, salt);
  }

  async compareEncryptedPassword(
    plainPassword: string,
    encriptedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(plainPassword, encriptedPassword);
  }

  static validateEndpoint(
    rolesValid: GlobalRolEnum[],
    user: IUserJWT,
    message: string = 'Accion no permitida',
  ) {
    if (!rolesValid.includes(user.rolId))
      throw new ForbiddenException(message);
  }
}
