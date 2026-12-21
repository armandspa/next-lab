export type Authorization =
	| {
			success: true;
			data: {
				id: number;
				name: string;
				username: string;
				role: string;
			};
	  }
	| { success: false; error: string };
