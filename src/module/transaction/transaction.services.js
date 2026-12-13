const transactionRepository = require('./transaction.repository.js');
const User = require('../user/user.model.js'); 

const transactionServices = {
	createTransaction: async ({ userId, transactionData }) => {
		const user = await User.findById(userId);
		if (!user) throw new Error('User not found');
		if (user.availableBalance < transactionData.amount) {
			throw new Error('Insufficient available balance');
		}

		user.availableBalance -= transactionData.amount;
		await user.save();
		const transaction = await transactionRepository.createTransaction({
			userId,
			transactionData,
		});

		return transaction;
	},


	getTransactions: async ({
		userId,
		search,
		status,
		startDate,
		endDate,
		page,
		limit,
	}) => {
		const result = await transactionRepository.getTransactions({
			userId,
			search,
			status,
			startDate,
			endDate,
			page,
			limit,
		});

		const transactions = result.transactions.map((transaction) => ({
			id: transaction.orderId,
			customer: transaction.customer.name,
			email: transaction.customer.email,
			initials: transaction.customer.initials,
			image: transaction.customer.image,
			product: transaction.product.name,
			type: transaction.product.type,
			date: new Date(transaction.transactionDate).toLocaleDateString(
				'en-US',
				{
					month: 'short',
					day: '2-digit',
					year: 'numeric',
				}
			),
			time: new Date(transaction.transactionDate).toLocaleTimeString(
				'en-US',
				{
					hour: '2-digit',
					minute: '2-digit',
					hour12: false,
				}
			),
			amount: transaction.amount,
			status: transaction.status,
		}));

		const totalPages = Math.ceil(result.total / limit);

		const hasData = transactions.length > 0;

		return {
			transactions,
			pagination: {
				page,
				limit,
				total: result.total,
				totalPages,
			},
			message: hasData
				? 'Transactions fetched successfully'
				: 'No transactions found',
		};
	},

	getTransactionStats: async ({
		userId,
		startDate,
		endDate,
	}) => {
		return await transactionRepository.getTransactionStats({
			userId,
			startDate,
			endDate,
		});
	},
};

module.exports = transactionServices;