import Joi from "joi";

type Add = {
	title: string;
	content: string;
};

const validateAdd = async (data: Add) => {
	const schema = Joi.object({
		title: Joi.string().min(10).required(),
		content: Joi.string().min(20).required(),
	});
	return schema.validate(data);
};

export { validateAdd };
