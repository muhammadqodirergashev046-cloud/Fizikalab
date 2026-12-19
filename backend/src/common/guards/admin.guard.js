import { Injectable, ForbiddenException } from '@nestjs/common';

/**
 * Oddiy admin himoyasi: so'rovda `x-admin-key` sarlavhasi .env dagi ADMIN_API_KEY ga teng bo'lishi kerak.
 * (Loyihada hali auth yo'q. Auth moduli qo'shilganda shu guard'ni JWT/role guard bilan almashtirish yetarli.)
 */
@Injectable()
export class AdminGuard {
  canActivate(context) {
    const req = context.switchToHttp().getRequest();
    const expected = process.env.ADMIN_API_KEY;
    if (!expected) {
      throw new ForbiddenException('ADMIN_API_KEY serverda sozlanmagan');
    }
    if (req.headers['x-admin-key'] !== expected) {
      throw new ForbiddenException('Admin huquqi talab qilinadi');
    }
    return true;
  }
}
