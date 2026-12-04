function NavBar() {
    return (
        <nav className="p-6 flex flex-row gap-16 border border-(--green-3) max-h-20 justify-center">
            <a href="https://google.com" className='hover:text-(--green-1) duration-300'>Home</a>
            <a href="https://google.com" className='hover:text-(--green-1) duration-300'>About</a>
            <a href="https://google.com" className='hover:text-(--green-1) duration-300'>Projects</a>
            <a href="https://google.com" className='hover:text-(--green-1) duration-300'>Contact</a>
        </nav>
    );
}

export default NavBar;