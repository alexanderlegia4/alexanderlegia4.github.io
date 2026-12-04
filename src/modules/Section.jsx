import clr_logo from '../assets/clr_logo.svg'
import Button from '../components/Button';
import resume from '../assets/LEGIA-Resume.pdf'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function Section() {
    return (
        <section className="flex flex-row justify-start border-b border-(--green-3) p-18 gap-30" id="about">
            <div className="">
                <img src={clr_logo} alt="Colour logo" className='w-96 h-auto'/>
            </div>
            <div className="w-2/3 max-w-[90ch]">
                <h1 className="text-(--main-typo) text-4xl font-semibold">
                    About
                </h1>
                <p className='mt-4 mb-12'>
                    As an aspiring engineer, I've always enjoyed software development as a way to explore how technology can be used to solve real-world problems.
                    From simple games in Scratch to entire full-stack applications, I want to continue developing my engineering skills through university and other personal projects.
                    <br /><br />
                    I’m now looking to branch out into mechatronics - the intersection of mechanical, electrical and software engineering. Through this, I want to explore how innovations can interact with the world, and possibly help us lead better lives.
                    <br /><br />
                    Having just graduated Year 12, I'm still exploring where I want to take my interests and how they might translate into a future career.
                    <br /><br />
                    In my spare time, I’m usually climbing, cubing or singing my heart out in my room.
                </p>
                <Button text={"View resume"} href={resume} external={true} icon={<FontAwesomeIcon icon={['fas', 'fa-arrow-up']} className='rotate-45 text-sm'/>} />
            </div>
        </section>
    );
}