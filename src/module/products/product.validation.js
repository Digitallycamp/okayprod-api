const Joi = require('joi');

const uploadedFileSchema = Joi.object({
	url: Joi.string().uri().required(),
	public_id: Joi.string().trim().required(),
});

const createProductSchema = Joi.object({
	product_type: Joi.string()
		.trim()
		.valid('digital', 'physical', 'service')
		.required(),

	product_name: Joi.string()
		.trim()
		.min(2)
		.max(150)
		.required(),

	product_description: Joi.string()
		.trim()
		.min(10)
		.max(5000)
		.required(),

	product_price: Joi.number()
		.min(0)
		.required(),

	compare_at_price: Joi.number()
		.min(0)
		.optional(),

	currency: Joi.string()
		.trim()
		.uppercase()
		.valid('NGN')
		.default('NGN'),

	cover_image: Joi.array()
		.items(uploadedFileSchema)
		.min(1)
		.max(1)
		.required(),

	digital_asset_file: Joi.array()
		.items(uploadedFileSchema)
		.when('product_type', {
			is: 'digital',
			then: Joi.array()
				.items(uploadedFileSchema)
				.min(1)
				.max(1)
				.required(),
			otherwise: Joi.array()
				.items(uploadedFileSchema)
				.max(1)
				.default([]),
		}),

	category: Joi.string().trim().optional().allow(''),
	sku: Joi.string()
		.trim()
		.when('product_type', {
			is: 'physical',
			then: Joi.string().required(),
			otherwise: Joi.string().optional().allow(''),
		}),

	barcode: Joi.string()
		.trim()
		.optional()
		.allow(''),

	weight: Joi.number()
		.min(0)
		.when('product_type', {
			is: 'physical',
			then: Joi.number().required(),
			otherwise: Joi.number().optional(),
		}),

	weight_unit: Joi.string()
		.valid('kg', 'g', 'lb', 'oz')
		.default('kg'),

	dimensions_length: Joi.number()
		.min(0)
		.when('product_type', {
			is: 'physical',
			then: Joi.number().required(),
			otherwise: Joi.number().optional(),
		}),

	dimensions_width: Joi.number()
		.min(0)
		.when('product_type', {
			is: 'physical',
			then: Joi.number().required(),
			otherwise: Joi.number().optional(),
		}),

	dimensions_height: Joi.number()
		.min(0)
		.when('product_type', {
			is: 'physical',
			then: Joi.number().required(),
			otherwise: Joi.number().optional(),
		}),
	
	pricing_model: Joi.string()
        .valid('fixed', 'hourly', 'daily', 'project')
        .when('product_type', {
            is: 'service',
            then: Joi.string().required(),
            otherwise: Joi.string().optional(),
        }),
    
    booking_url: Joi.string()
        .uri()
        .trim()
        .optional()
        .allow(''),

    delivery_timeline: Joi.string()
        .valid('instant', '1-2-days', '3-5-days', '1-2-weeks', 'custom')
        .when('product_type', {
            is: 'service',
            then: Joi.string().required(),
            otherwise: Joi.string().optional(),
        }),

    location_format: Joi.string()
        .valid('remote', 'in-person', 'hybrid')
        .when('product_type', {
            is: 'service',
            then: Joi.string().required(),
            otherwise: Joi.string().optional(),
        }),

	shipping_rate_type: Joi.string()
		.valid('calculated', 'flat')
		.default('calculated'),

	is_store_preview: Joi.boolean()
		.default(false),

	is_published: Joi.boolean()
		.default(true),
});

module.exports = {
	createProductSchema,
};