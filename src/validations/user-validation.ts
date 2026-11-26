import Joi from "joi";

type Data = {
	name?: string;
	username?: string;
	email?: string;
	password?: string;
}


const validateRegister = async (data: Data) => {
	const schema = Joi.object({
		name: Joi.string().min(5).max(25).required(),
		username: Joi.string().min(5).max(25).required(),
		email: Joi.string()
			.email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
			.required(),
		password: Joi.string().min(5).max(30).required(),
	});
	return schema.validate(data);
};

const validateLogin = async (data: Data) => {
	const schema = Joi.object({
		email: Joi.string()
			.email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
			.required(),
		password: Joi.string().min(5).required(),
	});
	return schema.validate(data);
};

const validateUpdate = async (data: Data) => {
	const schema = Joi.object({
		name: Joi.string().min(5).max(25).required(),
	});
	return schema.validate(data);
};

export { validateLogin, validateRegister, validateUpdate };
