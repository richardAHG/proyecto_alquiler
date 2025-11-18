import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';

import { ExtractJwt, Strategy } from 'passport-jwt';
import { EnvVars } from 'src/config/configuration';
import { IJwtPayload } from 'src/common/interfaces/jwt-payload.interface';

@Injectable()
export class JwtStrategyService extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: `${EnvVars.jwt.secretKey}`,
    });
  }

  async validate(user: IJwtPayload) {
    // console.log(user)
    if (!user) throw new UnauthorizedException();
    return user;
  }
}
