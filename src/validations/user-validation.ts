import Joi from "joi";
import { User } from "@/types/user-response"

const validateRegister = async (data: User) => {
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

const validateLogin = async (data: User) => {
	const schema = Joi.object({
		email: Joi.string()
			.email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
			.required(),
		password: Joi.string().min(5).required(),
	});
	return schema.validate(data);
};

const validateUpdate = async (data: User) => {
	const schema = Joi.object({
		name: Joi.string().min(5).max(25).required(),
	});
	return schema.validate(data);
};

export { validateLogin, validateRegister, validateUpdate };
