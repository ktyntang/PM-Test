import cn from "src/utils/cn";

export interface LinkButtonProps {
	children: React.ReactNode;
	href: string;
	variant?: "white" | "red" | "transparent";
	className?: string;
	target?: "_blank" | "_self";
	rel?: string;
}

export const LinkButton = ({ children, href, variant = "white", className = "", target, rel }: LinkButtonProps) => {
	const baseStyles =
		"px-8 py-3.5 rounded-full font-semibold text-base transition-all duration-300 inline-flex items-center justify-center gap-2 min-w-40 max-w-52";

	const variants = {
		white: "bg-white text-red-600",
		red: "border-2 border-white bg-red-600 text-white hover:bg-red-600/10",
		transparent: "border-2 border-white bg-none text-white hover:bg-white/10",
	};

	const isExternal = href.startsWith("http");
	const linkRel = rel || (isExternal && target === "_blank" ? "noopener noreferrer" : undefined);

	return (
		<a href={href} target={target} rel={linkRel} className={cn(`${baseStyles} ${variants[variant]}`, className)}>
			{children}
		</a>
	);
};
