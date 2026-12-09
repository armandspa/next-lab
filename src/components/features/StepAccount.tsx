import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function StepAccount({
	onSubmit,
	loading,
}: {
	onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
	loading: boolean;
}) {
	return (
		<>
			<form onSubmit={onSubmit} className="space-y-4">
				{/* name */}
				<Input
					type="text"
					name="nama"
					required
					placeholder=" Full Name"
				/>

				{/* Username */}
				<Input
					type="text"
					name="username"
					required
					placeholder=" Username"
				/>

				{/* Email */}
				<Input
					type="email"
					name="email"
					required
					placeholder=" Email"
				/>

				{/* Password */}
				<Input
					type="password"
					name="password"
					required
					placeholder=" Password"
				/>

				{/* button */}
				<Button loading={loading} text="Register" type="submit" />
			</form>
		</>
	);
}
