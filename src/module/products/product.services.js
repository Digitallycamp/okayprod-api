const productRepository = require('./product.repository.js');

const productServices = {
	createProduct: async ({ userId, productData }) => {
		const product = await productRepository.createProduct({
			userId,
			productData,
		});
		return product;
	},

	getProducts: async (userId) => {
		return await productRepository.getProductsByUser(userId);
	},
	getProductById: async (productId, userId) => {
	return await productRepository.getProductById(productId, userId);
},
};

module.exports = productServices;