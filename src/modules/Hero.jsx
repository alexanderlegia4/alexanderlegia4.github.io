import Button from "../components/Button";
import grid_bg from "../assets/grid_bg.svg";

export default function Hero() {
    return (
        <section className="min-h-[60dvh] flex flex-row justify-between border-b border-(--green-3)" id="hero">
            <div className="pl-18 content-center w-1/2">
                <h1 className="text-(--main-typo) font-[Newsreader] text-7xl font-medium">
                    Hi, I'm Alex
                </h1>
                <p className="mt-4 w-[48ch]">
                    Aspiring engineer interested in software development with experience in Audio/Visual technology.
                </p>
                <div className="flex flex-row gap-4 mt-4">
                    <Button text={"Projects"} variant={"primary"} href={"#projects"} />
                    <Button text={"Contact me"} variant={"secondary"} href={"#contact"} />
                </div>
            </div>
            <div className="flex-auto bg-[url(src/assets/grid_bg.svg)] bg-top-right bg-size-[auto_50%] mask-l-from-50% mask-l-to-95%" />
        </section>
    );
}