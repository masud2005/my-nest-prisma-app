import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class RolesAuthGuard extends AuthGuard('jwt') implements CanActivate {
    constructor(private roles: string[] = []) {
        super();
    }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const result = await super.canActivate(context) as boolean;
        if (!result) return false;
        
        const request = context.switchToHttp().getRequest();
        const user = request.user;

        if (!user) return false;
        if (!this.roles.includes(user.role)) {
            throw new ForbiddenException('You do not have permission to access this route');
        }

        return true;
    }
}
