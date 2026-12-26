// For Example :
// const { message, status, setMessage, setStatus } = useFlash();

import { useState } from "react";

export const useFlash = () => {
	const [message, setMessage] = useState("");
	const [status, setStatus] = useState(false);
	return { message, setMessage, status, setStatus };
};
