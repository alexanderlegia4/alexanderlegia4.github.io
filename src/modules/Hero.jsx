import Particles from "../components/Particles";

export default function Hero({ title, bio, actions }) {
    return (
        <section className="min-h-[60dvh] flex flex-row justify-between border-b border-(--green-3)" id="hero">
            <div className="pl-18 content-center w-1/2">
                <h1 className="text-(--main-typo) font-[Newsreader] text-7xl">
                    {title}
                </h1>
                <p className="mt-4 w-[48ch]">
                    {bio}
                </p>
                <div className="flex flex-row gap-4 mt-4">
                    {actions}
                </div>
            </div>
            <Particles />
        </section>
    );
}