const Product = require('./product.model.js');

const productRepository = {
	createProduct: async ({ userId, productData }) => {
		const product = await Product.create({
			...productData,
			user: userId,
		});
		return product;
	},

	getProductsByUser: async (userId) => {
		return await Product.find({ user: userId }).sort({ createdAt: -1 });
	},
	getProductById: async (productId, userId) => {
	return await Product.findOne({ _id: productId, user: userId });
},
};

module.exports = productRepository;