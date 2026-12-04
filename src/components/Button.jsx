const variant_styles = {
    primary: "bg-(--green-1) text-(--green-4) hover:bg-(--green-2) hover:text-(--body-typo)",
    secondary: "bg-(--green-3) text-(--green-1) hover:bg-(--green-2) hover:text-(--body-typo)",
    tertiary: "bg-none text-(--main-typo) underline decoration-[1.5px] decoration-transparent hover:decoration-(--main-typo)"
}

export default function Button({ text, variant = "primary", icon }) {
    return (
        <a href="#projects" className={`pt-3 pb-3 pr-9 pl-9 rounded-sm font-medium duration-300 cursor-pointer ${variant_styles[variant]}`}>
            {text} {icon}
        </a>
    );
}