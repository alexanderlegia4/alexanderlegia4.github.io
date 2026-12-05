import Textlink from "../components/Textlink";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Projects({ cards, viewAllHref }) {
    return (
        <section className="justify-start border-b border-(--green-3) p-18 gap-30" id="projects">
            <h1 className="text-(--main-typo) text-4xl font-semibold">
                Projects
            </h1>
            <div className="grid grid-cols-3 gap-6 mt-8 group pointer-events-none mb-6">
                {cards}
            </div>
            {viewAllHref}
        </section>       
    );
}