import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const variant_styles = {
    white: "text-(--green-5) hover:text-(--green-3) hover:decoration-(--green-3)",
    black: "text-(--main-typo) hover:text-(--green-1) hover:decoration-(--green-1)",
    projectrow: "text-(--main-typo) group-hover:text-(--green-5) group-hover:decoration-(--green-5) hover:text-(--main-typo) hover:decoration-(--main-typo) text-sm"
}

export default function Textlink({ href="/", text=href, variant="black", external=false}) {
    return (
        <a 
            href={href} 
            className={`${variant_styles[variant]} cursor-pointer duration-300 underline decoration-[1.5px] decoration-transparent`}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
        >
            {text} {external ? <FontAwesomeIcon icon={['fas', 'fa-arrow-up']} className='rotate-45 text-xs'/> : undefined}
        </a>
    );
}