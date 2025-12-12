import { FC } from "react";
import { Hamburger, LogoBlack } from "src/assets/misc";
import Icon from "src/components/general/Icon/Icon";
import { DesktopBar, HeaderProps, NavItem } from "src/layout/HeaderNav/DesktopBar";
import LanguageSelector from "src/layout/HeaderNav/LanguageSelector";

// Navigation items for the header
// Integrate with CMS in the future
const navItems: NavItem[] = [
	{ id: "trading", label: "Trading", href: "/trading", hasDropdown: true },
	{ id: "discover", label: "Discover", href: "/discover", hasDropdown: true },
	{ id: "promotions", label: "Promotions", href: "/promotions", hasDropdown: true },
	{ id: "company", label: "Company", href: "/company", hasDropdown: true },
	{
		id: "partner",
		label: "Partner with us",
		href: "/partner",
		isHighlight: true,
	},
];

export const Header: FC<HeaderProps> = ({ className = "" }) => {
	// TODO: implement MobileMenu
	// const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	// TODO : implement onNavItemClick to open dropdowns
	const onNavItemClick = (item: NavItem) => {
		console.log(`Nav item clicked: ${item.label}`);
	};

	return (
		<header className={`sticky top-0 z-40 bg-white shadow-sm ${className}`}>
			<DesktopBar navItems={navItems} onNavItemClick={onNavItemClick} />

			{/* Main Header */}
			<div className='block border-b border-gray-200 md:hidden'>
				<div className='container mx-auto px-4'>
					<div className='flex h-16 items-center justify-between lg:h-20'>
						<div className='flex items-center gap-4 lg:hidden'>
							<button
								// onClick={() => setMobileMenuOpen(true)}
								aria-label='Open menu'
							>
								<Icon src={Hamburger} alt='Menu' />
							</button>
							<img src={LogoBlack} alt='Premier Markets Logo' className='h-8 hover:cursor-pointer' />
						</div>
						<LanguageSelector />
					</div>
				</div>
			</div>
		</header>
	);
};
