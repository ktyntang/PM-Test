import cn from "src/utils/cn";

type IconProps = {
	src: string;
	alt: string;
	size?: "xs" | "sm" | "md" | "lg";
	/**
	 * - `"xs"` = 16px
	 * - `"sm"` = 20px
	 * - `"md"` = 24px
	 * - `"lg"` = 32px
	 */
	className?: string;
};

const Icon = ({ src, alt, size = "md", className }: IconProps) => (
	<img
		src={src}
		alt={alt}
		className={cn(
			"inline self-center",
			{ "h-4": size === "xs" },
			{ "h-5": size === "sm" },
			{ "h-6": size === "md" },
			{ "h-8": size === "lg" },
			className,
		)}
	/>
);

export default Icon;
