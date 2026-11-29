import Joi from "joi";

type Data = {
	title?: string;
	content?: string;
};

const validateAdd = async (data: Data) => {
	const schema = Joi.object({
		title: Joi.string().min(10).required(),
		content: Joi.string().min(20).required(),
	});
	return schema.validate(data);
};

const validateUpdate = async (data: Data) => {
	const schema = Joi.object({
		title: Joi.string().min(10).required(),
		content: Joi.string().min(20).required(),
	});
	return schema.validate(data);
};

export { validateAdd, validateUpdate };
