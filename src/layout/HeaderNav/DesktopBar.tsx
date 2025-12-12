import { FC, useState } from "react";
import { LogoBlack, User } from "src/assets/misc";
import Icon from "src/components/general/Icon/Icon";
import { LinkButton } from "src/components/general/LinkButton/LinkButton";
import LanguageSelector from "src/layout/HeaderNav/LanguageSelector";
import cn from "src/utils/cn";

export interface NavItem {
	id: string;
	label: string;
	href: string;
	hasDropdown?: boolean;
	isHighlight?: boolean;
}

export interface TopBarLink {
	id: string;
	label: string;
	href: string;
}

export interface AccountType {
	id: string;
	label: string;
	active: boolean;
}

export interface HeaderProps {
	className?: string;
}

interface DesktopNavProps {
	navItems: NavItem[];
	onNavItemClick?: (item: NavItem) => void;
}

const ChevronDownIcon = () => (
	<svg className='h-4 w-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
		<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
	</svg>
);

const ArrowRightIcon = () => (
	<svg className='h-4 w-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
		<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5l7 7-7 7' />
	</svg>
);

export const DesktopNav: FC<DesktopNavProps> = ({ navItems, onNavItemClick }) => {
	const handleClick = (e: React.MouseEvent, item: NavItem) => {
		if (onNavItemClick) {
			e.preventDefault();
			onNavItemClick(item);
		}
	};

	return (
		<nav className='hidden items-center md:flex md:gap-2 lg:gap-8'>
			{navItems.map((item) => (
				<a
					key={item.id}
					href={item.href}
					onClick={(e) => handleClick(e, item)}
					className={`flex items-center gap-2 text-sm font-medium transition-colors lg:text-base ${
						item.isHighlight ? "text-red-600 hover:text-red-700" : "text-gray-900 hover:text-gray-600"
					}`}
				>
					<span>{item.label}</span>
					{item.hasDropdown ? <ChevronDownIcon /> : <ArrowRightIcon />}
				</a>
			))}
		</nav>
	);
};

export const DesktopBar: FC<{ navItems: NavItem[]; onNavItemClick?: (item: NavItem) => void }> = ({
	navItems,
	onNavItemClick,
}) => {
	const [activeAccountType, setActiveAccountType] = useState<"personal" | "institutional">("personal");

	const accountTypes: AccountType[] = [
		{ id: "personal", label: "Personal", active: activeAccountType === "personal" },
		{ id: "institutional", label: "Institutional", active: activeAccountType === "institutional" },
	];

	const topBarLinks: TopBarLink[] = [
		{ id: "webtrader", label: "WebTrader", href: "/webtrader" },
		{ id: "support", label: "Support", href: "/support" },
		{ id: "demo", label: "Open Demo", href: "/demo" },
	];

	return (
		<>
			<div className='container mx-auto hidden h-10 items-center justify-between border-b border-gray-200 bg-white px-16 text-sm font-semibold md:flex'>
				{/* Account Type Switcher */}
				<div className='flex items-center gap-1'>
					{accountTypes.map((type, index) => (
						<div key={type.id} className='group flex items-center'>
							<button
								onClick={() => setActiveAccountType(type.id as "personal" | "institutional")}
								className={cn(
									"relative px-3 py-2 text-sm font-semibold text-black transition-colors group-hover:text-red-600",
									{
										"text-red-600": type.active,
									},
								)}
							>
								{type.label}
								<span
									className={cn("absolute right-0 -bottom-0.5 left-0 h-0.5", {
										"bg-red-600": type.active,
									})}
								/>
							</button>
							{index < accountTypes.length - 1 && <span className='text-gray-300'>|</span>}
						</div>
					))}
				</div>

				{/* Top Bar Links */}
				<div className='flex items-center text-black'>
					{topBarLinks.map((link) => (
						<a
							key={link.id}
							href={link.href}
							className='border-r-2 border-gray-300 px-2 font-semibold transition-colors hover:text-gray-900'
						>
							{link.label}
						</a>
					))}
					<LanguageSelector />
				</div>
			</div>
			<div className='hidden flex-row justify-between gap-4 py-4 md:flex md:px-12 lg:px-16'>
				<a href='/' className='h-11'>
					<img src={LogoBlack} alt='Premier Markets Logo' />;
				</a>
				<DesktopNav navItems={navItems} onNavItemClick={onNavItemClick} />

				{/* Account Management */}
				<div className='flex items-center gap-4'>
					<LinkButton variant='red' href='/login' className='px-6 py-2.5'>
						Register
					</LinkButton>
					<Icon src={User} alt='User Account' />
				</div>
			</div>
		</>
	);
};
