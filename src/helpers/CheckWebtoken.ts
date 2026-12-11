import jwt from "jsonwebtoken";

export const CheckWebtoken = ({ token }: { token: string }) => {
	
		// console.log(token);
		jwt.verify(token, "shhhhh", function (err, decoded) {
			console.log(decoded); // bar
            if (err) {
                console.error(err)

            }
		});
	
};
