import Link from "../components/Link";

function NavBar() {
    return (
        <nav className="p-6 flex flex-row gap-16 border border-(--green-3) max-h-20 justify-center" id="home">
            <Link href="#home" text='Home' />
            <Link href="#about" text='About' />
            <Link href="#projects" text='Projects' />
            <Link href="#contact" text='Contact' />
        </nav>
    );
}

export default NavBar;