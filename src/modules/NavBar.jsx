export default function NavBar({ content }) {
    return (
        <nav className="p-6 flex flex-row gap-16 border border-(--green-3) max-h-20 justify-center" id="home">
            {content}
        </nav>
    );
}