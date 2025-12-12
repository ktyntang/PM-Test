import { ExchangeRates, Phones } from "src/assets/images";
import { Button } from "src/components/general/Button/Button";

// Content for the Hero component
// These can be replaced with props or fetched from a CMS as needed
const title = "Trade Forex with Premier Markets";
const subtitle =
	"Access global markets with advanced trading tools, competitive spreads, and institutional grade execution.";
const primaryButtonText = "Start Trading";
const secondaryButtonText = "Try Demo Account";
const onPrimaryClick = () => console.log("Start Trading clicked");
const onSecondaryClick = () => console.log("Try Demo Account clicked");
const heroImage = <img src={Phones} alt='Phones displaying app' className='min-w-96' />;

export const HeroSection = () => {
	return (
		<section className='relative h-fit w-full overflow-hidden md:h-[691px]'>
			{/* Background Gradient */}
			<div
				className='absolute inset-0 hidden bg-linear-to-r from-[#320002] via-[#900006] to-[#ED1D25] md:block'
				style={{
					background: "linear-gradient(102.87deg, #320002 -27.78%, #900006 2.52%)",
				}}
			/>
			<div
				className='absolute top-0 right-0 hidden h-[700px] w-[1212px] md:block'
				style={{
					background: "linear-gradient(270.43deg, #ED1D25 4.8%, rgba(237, 29, 37, 0) 103.15%)",
				}}
			/>
			<div
				className='absolute inset-0 md:hidden'
				style={{
					background: "linear-gradient(180deg, #ED1D25 0%, #5C0206 100%)",
				}}
			/>

			{/* Content Container */}
			<div className='relative mx-auto h-full p-10 md:px-28 md:py-0'>
				<div className='container mx-auto flex h-full flex-col items-center justify-between gap-8 md:flex-row'>
					<div className='flex max-w-[515px] flex-col gap-8 text-center md:mb-44 md:text-left'>
						{/* TODO: Replace title font with Gilroy Bold */}
						<h1 className='text-[40px] font-bold text-white md:text-7xl'>{title}</h1>
						<p className='mx-auto max-w-md text-xl text-white'>{subtitle}</p>

						<div className='flex flex-col items-center gap-6 md:flex-row'>
							<Button variant='primary' onClick={onPrimaryClick}>
								{primaryButtonText}
							</Button>
							<Button variant='secondary' onClick={onSecondaryClick}>
								{secondaryButtonText}
							</Button>
						</div>
					</div>
					<div>{heroImage}</div>
				</div>

				{/* Curved white overlay */}
				<div className='absolute right-0 bottom-0 left-0 flex h-fit w-screen items-end justify-center bg-white md:h-44 md:[clip-path:ellipse(75%_100%_at_55%_100%)]'>
					{/* TODO: Replace with ExchangeRateTickerTape component */}
					<img src={ExchangeRates} alt='Exchange Rates' className='h-auto max-w-[150%] py-0 md:py-6' />
				</div>
			</div>
		</section>
	);
};
