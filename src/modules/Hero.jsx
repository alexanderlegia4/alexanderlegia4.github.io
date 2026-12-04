import Button from "../components/Button";
import grid_bg from "../assets/grid_bg.svg";

function Hero() {
    return (
        <section className="h-140 flex flex-row justify-between gap-128 border-b border-(--green-3)">
            <div className="pl-18 content-center">
                <h1 className="text-(--main-typo) font-[Newsreader] text-7xl">
                    Hi, I'm Alex
                </h1>
                <p className="mt-4 w-[48ch]">
                    Aspiring engineer interested in software development with experience in Audio/Visual technology.
                </p>
                <div className="flex flex-row gap-4 mt-4">
                    <Button text={"Projects"} variant={"primary"} />
                    <Button text={"Contact me"} variant={"secondary"} />
                </div>
            </div>
            <div className="flex-auto bg-[url(src/assets/grid_bg.svg)] bg-top-right bg-size-[auto_319px] mask-l-from-50% mask-l-to-95%">
                {/* <img src={grid_bg} alt="Grid background"/> */}
            </div>
        </section>
    );
}

export default Hero;