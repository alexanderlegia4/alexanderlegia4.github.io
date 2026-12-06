import Textlink from "../components/Textlink";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Projects({ cards, viewAllHref }) {
    return (
        <section className="justify-start border-b border-(--green-3) p-18 gap-30 max-md:px-6 max-md:py-8 max-lg:px-10" id="projects">
            <h1 className="text-(--main-typo) text-4xl font-semibold">
                Projects
            </h1>
            <div className="grid grid-cols-3 gap-6 mt-8 group pointer-events-none mb-6 max-md:grid-cols-1 max-2xl:grid-cols-2">
                {cards}
            </div>
            {viewAllHref}
        </section>       
    );
}