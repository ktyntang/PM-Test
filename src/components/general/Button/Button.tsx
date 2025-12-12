export interface ButtonProps {
	children: React.ReactNode;
	onClick?: () => void;
	variant?: "primary" | "secondary";
	className?: string;
}

export const Button = ({ children, onClick, variant = "primary", className = "" }: ButtonProps) => {
	const baseStyles =
		"px-8 py-3.5 rounded-full font-semibold text-base transition-all duration-300 flex items-center justify-center gap-2 min-w-40 max-w-52";

	const variants = {
		primary: "bg-white text-red-600",
		secondary: "border-2 border-white bg-red text-white hover:bg-white/10",
	};

	return (
		<button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
			{children}
		</button>
	);
};
