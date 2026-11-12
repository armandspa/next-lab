import Joi from "joi";

type registerData = {
	name: string;
	username: string;
	email: string;
	password: string;
};

const registerValidation = async (data: registerData) => {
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

type LoginData = {
	email: string;
	password: string;
};

const loginValidation = async (data: LoginData) => {
	const schema = Joi.object({
		email: Joi.string()
			.email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
			.required(),
		password: Joi.string().min(6).required(),
	});
	return schema.validate(data);
};

export { registerValidation, loginValidation };
