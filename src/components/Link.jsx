const variant_styles = {
    white: "text-(--green-5) hover:text-(--green-3) hover:decoration-(--green-3)",
    black: "text-(--main-typo) hover:text-(--green-1) hover:decoration-(--green-1)"
}

export default function Link({ href="/", text, variant="black", external=false}) {
    return (
        <a 
            href={href} 
            className={`${variant_styles[variant]} cursor-pointer duration-300 underline decoration-[1.5px] decoration-transparent`}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
        >
            {text}
        </a>
    );
}