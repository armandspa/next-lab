// src/components/SubmitButton.tsx
import React from "react";

interface SubmitButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>
   {
  loading?: boolean;
  loadingText?: string;
  text?: string;
}

export default function Button({
  loading = false,
  loadingText = "Loading...",
  text = "Submit",
  type = "submit",
  disabled = false,
  className = "",
  ...props
}: SubmitButtonProps) {
  return (
    <button
      type={type}
      disabled={loading || disabled}
      className={`w-full py-3 px-4 mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <span className="loading-spinner w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          <span>{loadingText}</span>
        </>
      ) : (
        <span>{text}</span>        
      )}
    </button>
  );
}