import Textlink from "./Textlink";

export default function Projectrow({ year, name, where, built, link }) {
    return (
        <tr className="hover:bg-(--green-2) hover:text-(--green-5) group">
            <td data-label="year" className="max-lg:min-h-13">{year}</td>
            <td data-label="name" className="max-lg:min-h-13">{name}</td>
            <td data-label="made at" className="max-lg:min-h-13 max-lg:hidden!">{where}</td>
            <td data-label="built with" className="max-lg:min-h-13">{built}</td>
            <td data-label="link" className="text-wrap wrap-anywhere max-lg:min-h-13">
                {link ? <Textlink href={link} external={true} variant="projectrow"/> : ""}
            </td>
        </tr>
    );
}