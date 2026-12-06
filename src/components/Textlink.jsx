import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const variant_styles = {
    white: "text-(--green-5) hover:text-(--green-3) hover:decoration-(--green-3)",
    black: "text-(--main-typo) hover:text-(--green-1) hover:decoration-(--green-1)",
    projectrow: "text-(--main-typo) group-hover:text-(--green-5) group-hover:decoration-(--green-5) hover:text-(--main-typo) hover:decoration-(--main-typo) text-xs max-xl:truncate"
}

export default function Textlink({ href="/", text=href, variant="black", external=false}) {
    return (
        <div className={variant === "projectrow" ? 'max-xl:flex max-xl:items-center max-xl:justify-end max-xl:h-5.25' : ''}>
            <a 
                href={href} 
                className={`${variant_styles[variant]} max-xl:inline-flex max-xl:items-center max-xl:gap-1 xl:inline-block cursor-pointer duration-300 underline decoration-[1.5px] decoration-transparent max-xl:max-w-240 max-lg:max-w-120 max-md:max-w-90 max-sm:max-w-50`}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
            >
                <span className="max-xl:truncate">{text}</span>
                {external && (
                    <FontAwesomeIcon 
                        icon={['fas', 'arrow-up']} 
                        className="rotate-45 text-xs max-xl:shrink-0 xl:ml-1" 
                    />
                )}
            </a>
        </div>
    );
}