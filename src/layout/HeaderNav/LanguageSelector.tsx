import { Flag } from "src/assets/misc";
import Icon from "src/components/general/Icon/Icon";
import cn from "src/utils/cn";

const LanguageSelector = ({ className = "", language = "EN" }) => (
	<button className={cn("flex items-center text-sm text-black transition-colors hover:text-gray-900", className)}>
		<Icon src={Flag} alt='Language Flag' size='md' />
		<span className='font-semibold'>{language}</span>
	</button>
);

export default LanguageSelector;
