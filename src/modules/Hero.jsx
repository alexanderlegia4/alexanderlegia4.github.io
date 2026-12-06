import Particles from "../components/Particles";

export default function Hero({ title, bio, actions }) {
    return (
        <section className="min-h-[60dvh] flex flex-row justify-between border-b border-(--green-3) max-sm:relative max-sm:isolate" id="hero">
            <div className="pl-18 content-center w-1/2 max-sm:w-full max-md:pl-6 max-md:pr-6">
                <h1 className="text-(--main-typo) font-[Newsreader] text-7xl max-md:text-5xl text-nowrap">
                    {title}
                </h1>
                <p className="mt-4 w-[48ch] max-sm:w-auto">
                    {bio}
                </p>
                <div className="flex flex-row gap-4 mt-4 max-md:flex-col">
                    {actions}
                </div>
            </div>
            <Particles />
        </section>
    );
}