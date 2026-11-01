import Joi from "joi";

type data = {
	name: string;
	email: string;
	password: string;
};

export const validateUserData = async (data: data) => {
	// return
	const schema = Joi.object({
		name: Joi.string().min(3).max(30).required(),
		email: Joi.string()
			.email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
			.required(),
		password: Joi.string().min(6).required(),
	});
	return schema.validate(data);
};


type LoginData = {
    email: string;
    password: string;
};

export const validateLoginData = async (data: LoginData) => {
	const schema = Joi.object({
		email: Joi.string()
			.email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
			.required(),
		password: Joi.string().min(6).required(),
	});
	return schema.validate(data);
};
