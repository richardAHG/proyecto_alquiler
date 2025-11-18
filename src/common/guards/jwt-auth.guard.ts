import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../constants/metadata-decorators.const';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') implements CanActivate {
  constructor(private _reflector: Reflector) {
    super();
  }

  canActivate(context: ExecutionContext) {
    // console.log('🔐 JwtAuthGuard ejecutándose...');
    
    const isPublic = this._reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    
    if (isPublic) {
      // console.log('🔓 Ruta pública, acceso permitido');
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);
    
    // console.log('📨 Token recibido:', token ? '✅ Presente' : '❌ Faltante');
    
    return super.canActivate(context);
  }

  handleRequest(err: any, user: any, info: any) {
    // console.log('🔍 handleRequest - Error:', err?.message);
    // console.log('🔍 handleRequest - Info:', info?.message);
    // console.log('🔍 handleRequest - User:', user ? '✅ Presente' : '❌ Faltante');
    
    if (err || !user) {
      throw new UnauthorizedException(info?.message || 'Token inválido');
    }
    return user;
  }

  private extractTokenFromHeader(request: any): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
