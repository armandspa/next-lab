import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function StepProfil({
	onSubmit,
	loading,
}: {
	onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
	loading: boolean;
}) {
	return (
		<>
			<form onSubmit={onSubmit} className="space-y-4">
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
