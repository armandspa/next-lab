// src/components/SubmitButton.tsx
import React from "react";

interface SubmitInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
	type?: string;
	placeholder?: string;
    name?: string;
}

export default function Input({
	type ,
	placeholder ,
    name,
}: SubmitInputProps) {
	return (
		<div className="relative">
			<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"></div>
			<input
				type={type}
				name={name}
				required
				placeholder={placeholder}
				className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all duration-200 text-gray-700 placeholder-gray-400"
			/>
		</div>
	);
}
