const User = require('../user/user.model.js');
const Transaction = require('../transaction/transaction.model.js'); // <-- Import Transaction model
const mongoose = require('mongoose');

const billingController = {
	getBillingDetails: async (req, res) => {
		try {
			const userId = req.session.user.id;
			const user = await User.findById(userId);
			
			const oneWeekAgo = new Date();
			oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

			const weeklyStats = await Transaction.aggregate([
				{
					$match: {
						user: new mongoose.Types.ObjectId(userId),
						status: 'COMPLETED',
						transactionDate: { $gte: oneWeekAgo }
					}
				},
				{
					$group: {
						_id: null,
						total: { $sum: '$amount' }
					}
				}
			]);

			const weeklyGrowth = weeklyStats[0]?.total || 0;

			const recentTransactions = await Transaction.find({ user: userId })
				.sort({ transactionDate: -1 })
				.limit(5);

			const formattedTransactions = recentTransactions.map(tx => ({
				id: tx.orderId,
				title: `Sale: ${tx.product.name}`,
				date: new Date(tx.transactionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
				status: tx.status === 'COMPLETED' ? 'Cleared' : tx.status === 'PENDING' ? 'Pending' : 'Paid',
				amount: tx.amount,
				type: 'sale'
			}));

			return res.status(200).json({
				success: true,
				message: 'Billing details retrieved',
				data: {
					availableBalance: user.availableBalance,
					currency: 'USD',
					weeklyGrowth: weeklyGrowth,
					payoutMethod: {
						bankName: 'Chase Checking',
						accountLast4: '4829',
						isVerified: true,
					},
					payoutSchedule: 'Weekly (Fridays)',
					nextPayoutDate: 'Oct 27, 2023',
					transactions: formattedTransactions
				}
			});
		} catch (error) {
			console.error('Error fetching billing:', error);
			return res.status(500).json({ success: false, message: 'Internal server error' });
		}
	},
};

module.exports = billingController;