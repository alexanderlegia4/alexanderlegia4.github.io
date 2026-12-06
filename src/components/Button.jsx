const variant_styles = {
    primary: "bg-(--green-1) text-(--green-4) hover:bg-(--green-2) hover:text-(--body-typo)",
    secondary: "bg-(--green-3) text-(--green-1) hover:bg-(--green-2) hover:text-(--body-typo)",
}

export default function Button({ text, variant="primary", icon, href="#hero", external=false}) {
    return (
        <a 
            href={href}
            className={`pt-3 pb-3 pr-9 pl-9 rounded-sm font-medium duration-300 cursor-pointer text-center ${variant_styles[variant]}`}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
        >
            {text} {icon}
        </a>
    );
}