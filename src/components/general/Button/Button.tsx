import cn from "src/utils/cn";

export interface ButtonProps {
	children: React.ReactNode;
	onClick?: () => void;
	variant?: "white" | "red" | "transparent";
	className?: string;
}

export const Button = ({ children, onClick, variant = "white", className = "" }: ButtonProps) => {
	const baseStyles =
		"px-8 py-3.5 rounded-full font-semibold text-base transition-all duration-300 flex items-center justify-center gap-2 min-w-40 max-w-52";

	const variants = {
		white: "bg-white text-red-600",
		red: "border-2 border-white bg-red-600 text-white hover:bg-red-600/10",
		transparent: "border-2 border-white bg-none text-white hover:bg-white/10",
	};

	return (
		<button onClick={onClick} className={cn(`${baseStyles} ${variants[variant]}`, className)}>
			{children}
		</button>
	);
};
