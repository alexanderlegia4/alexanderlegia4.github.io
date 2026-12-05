import Textlink from "./Textlink";

export default function Projectrow({ year, name, where, built, link }) {
    return (
        <tr className="hover:bg-(--green-2) hover:text-(--green-5) group">
            <td>{year}</td>
            <td>{name}</td>
            <td>{where}</td>
            <td>{built}</td>
            <td>
                <Textlink 
                    href={link}
                    external={true}
                    variant="projectrow"
                />
            </td>
        </tr>
    );
}