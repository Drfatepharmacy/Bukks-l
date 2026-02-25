import { Injectable } from '@nestjs/common';

@Injectable()
export class PaymentService {
  async initializeTransaction(amount: number, email: string): Promise<any> {
    console.log(`Mock initializing payment of ${amount} for ${email}`);
    return { status: 'success', reference: 'mock_ref_' + Date.now() };
  }
}
