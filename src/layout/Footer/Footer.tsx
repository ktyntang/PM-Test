import { ReactNode } from "react";
import { ApplePay, Mastercard, PayPal, Skrill, Visa } from "src/assets/icons/payment";
import { Facebook, Instagram, LinkedIn, Twitter, YouTube } from "src/assets/icons/social";
import { Logo } from "src/assets/misc";
import Icon from "src/components/general/Icon/Icon";

export interface FooterLink {
	id: string;
	label: string;
	href: string;
	external?: boolean;
}

export interface FooterColumn {
	id: string;
	title: string;
	links: FooterLink[];
}

// Content for the Footer component
// These can be replaced with props or fetched from a CMS as needed
const disclaimer =
	"CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. 21.38% of retail investor accounts generate profits when trading CFDs with this provider. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.";
const legalText =
	"CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. 21.38% of retail investor accounts generate profits when trading CFDs with this provider. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.";
const companyInfo =
	"Premier Markets Ltd, trading as Premier Markets is a company incorporated under company number: A000003075 in Anguilla. Our registered office is located at Anguilla, The Valley, Kismet House, Sandy Hill, P.O Box P.O.Box 174 The information on this site is not directed at residents of Russia, Afghanistan, Belgium, Canada, India, United States or any country or jurisdiction where such distribution or use would be contrary to local law, sanctions or regulation.";
const copyright = "Copyright © 2025 Premier Markets - All Rights Reserved";

const footerColumns: FooterColumn[] = [
	{
		id: "quick-links",
		title: "Quick links",
		links: [
			{ id: "about", label: "About Us", href: "/about" },
			{ id: "markets", label: "Our Markets", href: "/markets" },
			{ id: "platforms", label: "Platforms", href: "/platforms" },
			{ id: "pricing", label: "Pricing", href: "/pricing" },
		],
	},
	{
		id: "support",
		title: "Support",
		links: [
			{ id: "help", label: "Help Center", href: "/help" },
			{ id: "faq", label: "FAQs", href: "/faq" },
			{ id: "terms", label: "Terms & Conditions", href: "/terms" },
			{ id: "privacy", label: "Privacy Policy", href: "/privacy" },
		],
	},
	{
		id: "company",
		title: "Company",
		links: [
			{ id: "careers", label: "Careers", href: "/careers" },
			{ id: "news", label: "News & Updates", href: "/news" },
			{ id: "partnerships", label: "Partnerships", href: "/partnerships" },
			{ id: "legal", label: "Legal Documents", href: "/legal" },
		],
	},
];

const socialLinks: { id: string; label: string; href: string; icon: ReactNode }[] = [
	{
		id: "facebook",
		label: "Facebook",
		href: "https://facebook.com",
		icon: <Icon src={Facebook} alt='Facebook' />,
	},
	{
		id: "linkedin",
		label: "LinkedIn",
		href: "https://linkedin.com",
		icon: <Icon src={LinkedIn} alt='LinkedIn' />,
	},
	{
		id: "instagram",
		label: "Instagram",
		href: "https://instagram.com",
		icon: <Icon src={Instagram} alt='Instagram' />,
	},
	{
		id: "youtube",
		label: "YouTube",
		href: "https://youtube.com",
		icon: <Icon src={YouTube} alt='YouTube' />,
	},
	{
		id: "twitter",
		label: "Twitter",
		href: "https://twitter.com",
		icon: <Icon src={Twitter} alt='Twitter' />,
	},
];

const paymentMethods: { id: string; name: string; icon: ReactNode }[] = [
	{
		id: "paypal",
		name: "PayPal",
		icon: <Icon src={PayPal} alt='PayPal' className='h-5 md:h-6' />,
	},
	{
		id: "mastercard",
		name: "MasterCard",
		icon: <Icon src={Mastercard} alt='MasterCard' className='h-5 md:h-6' />,
	},
	{
		id: "skrill",
		name: "Skrill",
		icon: <Icon src={Skrill} alt='Skrill' className='h-5 md:h-6' />,
	},
	{
		id: "applepay",
		name: "Apple Pay",
		icon: <Icon src={ApplePay} alt='Apple Pay' className='h-5 md:h-6' />,
	},
	{
		id: "visa",
		name: "Visa",
		icon: <Icon src={Visa} alt='Visa' className='h-5 md:h-6' />,
	},
];

export const Footer = () => {
	return (
		<footer className='bg-black text-white/60'>
			{/* Payment Methods Section */}
			{paymentMethods.length > 0 && (
				<div className='border-b border-white/20'>
					<div className='container mx-auto p-6 md:p-8'>
						<div className='flex flex-wrap items-center justify-center gap-6 md:gap-8 lg:gap-12'>
							{paymentMethods.map((method) => (
								<div
									key={method.id}
									className='opacity-80 transition-opacity hover:opacity-100'
									title={method.name}
								>
									{method.icon}
								</div>
							))}
						</div>
					</div>
				</div>
			)}

			{/* Main Footer Content */}
			<div className='container mx-auto flex flex-col gap-0 px-0 md:flex-row md:gap-16 lg:px-16'>
				{/* Logo and Disclaimer Section */}
				<div className='flex-1 p-8 md:px-0 md:py-12'>
					<img src={Logo} alt='Premier Markets Logo' className='mb-4 h-8 md:h-11' />
					{disclaimer && <p className='max-w-xl text-sm leading-relaxed'>{disclaimer}</p>}

					{/* Social Links */}
					<div className='mt-4 ml-auto flex items-center gap-3'>
						{socialLinks.map((social) => (
							<a
								key={social.id}
								href={social.href}
								target='_blank'
								rel='noopener noreferrer'
								aria-label={social.label}
							>
								{social.icon}
							</a>
						))}
					</div>
				</div>

				{/* Footer Columns */}
				<div className='flex flex-1 flex-row justify-between gap-8 border-t border-white/20 p-8 md:gap-12 md:border-none md:p-12'>
					{footerColumns.map((column) => (
						<div key={column.id}>
							<h3 className='mb-4 text-base font-semibold text-white md:mb-6 md:text-lg'>
								{column.title}
							</h3>
							<ul className='space-y-3 md:space-y-4'>
								{column.links.map((link) => (
									<li key={link.id}>
										<a
											href={link.href}
											className='block text-sm transition-colors duration-200 hover:text-white md:text-base'
											target={link.external ? "_blank" : undefined}
											rel={link.external ? "noopener noreferrer" : undefined}
										>
											{link.label}
										</a>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>

			{/* Legal Text Section */}
			<div className='border-t border-white/20'>
				<div className='container mx-auto p-8 text-left md:py-10 md:text-center'>
					<p className='mb-6 text-xs leading-relaxed md:text-sm'>{legalText}</p>
					<p className='text-xs leading-relaxed md:text-sm'>{companyInfo}</p>
				</div>
			</div>

			{/* Copyright Section */}
			<div className='border-t border-white/20'>
				<div className='container mx-auto py-6 md:py-8'>
					<p className='text-center text-xs md:text-sm'>{copyright}</p>
				</div>
			</div>
		</footer>
	);
};
