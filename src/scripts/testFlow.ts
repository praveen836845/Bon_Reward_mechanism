import dotenv from 'dotenv';
import { TestDatabaseConfig } from '@/config/testDatabase';
import { UserRepository } from '@/repositories/UserRepository';
import { BillRepository } from '@/repositories/BillRepository';
import { RewardRepository } from '@/repositories/RewardRepository';
import { PaymentService } from '@/services/PaymentService';
import { RewardService } from '@/services/RewardService';
import { Logger } from '@/utils/logger';
import { BillStatus } from '@/types';

dotenv.config();

class BONRewardSystemTest {
  private logger = Logger.getInstance();
  private userRepository = new UserRepository();
  private billRepository = new BillRepository();
  private rewardRepository = new RewardRepository();
  private paymentService = new PaymentService();
  private rewardService!: RewardService;

  public async runCompleteTest(): Promise<void> {
    try {
      this.logger.info('🚀 Starting BON Reward System Test Flow...');

      // Connect to in-memory database
      const database = TestDatabaseConfig.getInstance();
      await database.connect();

      // Initialize reward service
      this.rewardService = new RewardService(this.billRepository, this.rewardRepository);

      // Step 1: Create a test user
      const user = await this.userRepository.create({
        email: 'test.user@bon.com',
        name: 'Test User'
      });
      const userId = (user as any)._id.toString();
      this.logger.info(`✅ Step 1: Created user - ${user.email} (ID: ${userId})`);

      // Step 2: Create bills with different scenarios
      await this.createTestBills(userId);

      // Step 3: Test payment flow and reward eligibility
      await this.testPaymentFlow(userId);

      // Step 4: Display final results
      await this.displayResults(userId);

      this.logger.info('🎉 BON Reward System Test Completed Successfully!');

    } catch (error) {
      this.logger.error('❌ Error in test flow:', error);
    } finally {
      const database = TestDatabaseConfig.getInstance();
      await database.disconnect();
      process.exit(0);
    }
  }

  private async createTestBills(userId: string): Promise<void> {
    this.logger.info('📋 Step 2: Creating test bills...');

    // Create 4 bills - 2 already paid on time, 1 pending (will be paid on time), 1 future bill
    const bills = [
      {
        userId,
        amount: 150.00,
        dueDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
        status: BillStatus.PAID,
        paymentDate: new Date(Date.now() - 32 * 24 * 60 * 60 * 1000) // Paid 2 days early
      },
      {
        userId,
        amount: 200.00,
        dueDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), // 15 days ago
        status: BillStatus.PAID,
        paymentDate: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000) // Paid 1 day early
      },
      {
        userId,
        amount: 175.00,
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // Tomorrow (will pay on time)
        status: BillStatus.PENDING
      },
      {
        userId,
        amount: 225.00,
        dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        status: BillStatus.PENDING
      }
    ];

    for (const billData of bills) {
      const bill = await this.billRepository.create(billData);
      this.logger.info(`   📄 Created bill: $${bill.amount} - Due: ${new Date(bill.dueDate).toDateString()} - Status: ${bill.status}`);
    }
  }

  private async testPaymentFlow(userId: string): Promise<void> {
    this.logger.info('💳 Step 3: Testing payment flow and reward eligibility...');

    // Get all pending bills
    const allBills = await this.billRepository.findByUserId(userId);
    const pendingBills = allBills.filter(bill => bill.status === BillStatus.PENDING);

    this.logger.info(`   Found ${pendingBills.length} pending bills`);

    // Check eligibility before paying the third bill
    const eligibleBefore = await this.rewardService.isEligibleForReward(userId);
    this.logger.info(`   🎯 Reward eligible before payment: ${eligibleBefore ? 'YES' : 'NO'}`);

    // Pay the first pending bill (this should be the 3rd bill paid on time)
    if (pendingBills.length > 0) {
      const billToPay = pendingBills[0];
      this.logger.info(`   💰 Paying bill: $${billToPay.amount} (ID: ${(billToPay as any)._id})`);

      // Process payment
      const paymentResult = await this.paymentService.processPayment({
        billId: (billToPay as any)._id.toString()
      });

      if (paymentResult.success) {
        // Update bill status
        const updatedBill = await this.billRepository.update((billToPay as any)._id.toString(), {
          status: BillStatus.PAID,
          paymentDate: new Date()
        });

        this.logger.info(`   ✅ Payment successful! Transaction ID: ${paymentResult.transactionId}`);

        // Check for reward eligibility after payment
        const reward = await this.rewardService.checkEligibilityAndIssueReward(userId);

        if (reward) {
          this.logger.info(`   🎁 REWARD ISSUED! ${reward.provider} $${reward.amount} Gift Card - Code: ${reward.code}`);
        } else {
          this.logger.info(`   ❌ No reward issued - user not eligible yet`);
        }
      } else {
        this.logger.error(`   ❌ Payment failed: ${paymentResult.error}`);
      }
    }
  }

  private async displayResults(userId: string): Promise<void> {
    this.logger.info('📊 Step 4: Final Results Summary...');

    // Get all bills
    const bills = await this.billRepository.findByUserId(userId);
    const paidBills = bills.filter(bill => bill.status === BillStatus.PAID);
    const pendingBills = bills.filter(bill => bill.status === BillStatus.PENDING);

    this.logger.info(`   📋 Total Bills: ${bills.length}`);
    this.logger.info(`   ✅ Paid Bills: ${paidBills.length}`);
    this.logger.info(`   ⏳ Pending Bills: ${pendingBills.length}`);

    // Check on-time payments
    const onTimeBills = paidBills.filter(bill => {
      if (!bill.paymentDate) return false;
      return bill.paymentDate <= bill.dueDate;
    });

    this.logger.info(`   🎯 On-time Payments: ${onTimeBills.length}/${paidBills.length}`);

    // Get last 3 bills payment status
    const lastThreeBills = await this.billRepository.findLastBillsByUserId(userId, 3);
    const lastThreePaidOnTime = lastThreeBills.filter(bill => {
      if (bill.status !== BillStatus.PAID || !bill.paymentDate) return false;
      return bill.paymentDate <= bill.dueDate;
    });

    this.logger.info(`   📈 Last 3 Bills Paid On Time: ${lastThreePaidOnTime.length}/3`);

    // Get rewards
    const rewards = await this.rewardRepository.findByUserId(userId);
    this.logger.info(`   🎁 Total Rewards Earned: ${rewards.length}`);

    if (rewards.length > 0) {
      rewards.forEach(reward => {
        this.logger.info(`      💳 ${reward.provider} $${reward.amount} Gift Card - Code: ${reward.code}`);
      });
    }

    // Final eligibility check
    const currentlyEligible = await this.rewardService.isEligibleForReward(userId);
    this.logger.info(`   🏆 Currently Eligible for Reward: ${currentlyEligible ? 'YES' : 'NO'}`);
  }
}

// Run the test
const test = new BONRewardSystemTest();
test.runCompleteTest();
