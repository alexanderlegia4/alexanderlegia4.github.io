import { faSlideshare } from "@fortawesome/free-brands-svg-icons";

export default function Section({ heading, body, image, actions, reverse=false }) {
    return (
        <section className={`flex border-b border-(--green-3) p-18 gap-30 ${reverse ? 'flex-row-reverse justify-end' : 'flex-row justify-start'} max-md:flex-col max-md:p-6 max-md:gap-10 max-lg:p-10`} id="about">
            <div className="flex items-center justify-center">
                {image}
            </div>
            <div className="w-2/3 max-w-[90ch] max-md:w-auto max-sm:text-justify max-lg:text-pretty max-sm:text-balance">
                <h1 className="text-(--main-typo) text-4xl font-semibold">
                    {heading}
                </h1>
                <p className='mt-4 mb-12 max-md:mb-6'>
                    {body}
                </p>
                <div className="flex flex-row gap-4 mt-4">
                    {actions}
                </div>
            </div>
        </section>
    );
}