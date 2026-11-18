import Joi from "joi";

type Register = {
	name: string;
	username: string;
	email: string;
	password: string;
};

const validateRegister = async (data: Register) => {
	const schema = Joi.object({
		name: Joi.string().min(10).max(20).required(),
		username: Joi.string().min(5).max(25).required(),
		email: Joi.string()
			.email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
			.required(),
		password: Joi.string().min(6).max(20).required(),
	});
	return schema.validate(data);
};

type Login = {
	email: string;
	password: string;
};

const validateLogin = async (data: Login) => {
	const schema = Joi.object({
		email: Joi.string()
			.email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
			.required(),
		password: Joi.string().min(6).required(),
	});
	return schema.validate(data);
};

type Update = {
	name: string;
};

const validateUpdate = async (data: Update) => {
	const schema = Joi.object({
		name: Joi.string().min(10).max(20).required(),
	});
	return schema.validate(data);
};

export { validateLogin, validateRegister, validateUpdate };
