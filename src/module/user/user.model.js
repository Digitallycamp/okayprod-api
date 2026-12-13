const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
	username: { type: String, unique: true, default: 'SS' },
	email: { type: String, required: true, unique: true },
	password: { type: String, required: true },
	provider: { type: String, default: 'local' },
	resetPasswordToken: { type: String, default: null },
	resetPasswordExpires: { type: Date, default: null },
	twoFactorEnabled: { type: Boolean, default: false },
	role: { type: String, enum: ['seller', 'admin'], default: 'seller' },
	availableBalance: { 
		type: Number, 
		default: 4250.00 // The starting balance from Figma
	},
});

userSchema.pre('save', async function () {
	if (!this.isModified('password')) return;

	this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = async function (userPassword) {
	return await bcrypt.compare(userPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
