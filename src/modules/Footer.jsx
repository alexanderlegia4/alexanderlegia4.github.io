import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import footerBg from '../assets/footer_bg.svg'
import resume from '../assets/LEGIA-Resume.pdf'
import Textlink from '../components/Textlink';
import Copyable from '../components/Copyable';

export default function Footer() {
    return (
        <footer className="h-70 bg-(--green-1) text-(--green-5) flex flex-row justify-between max-md:flex-col max-md:h-auto">
            <div className='flex flex-row gap-35 pl-18 pt-12 w-1/2 max-sm:flex-col max-lg:w-full max-md:px-6 max-md:py-8 max-sm:gap-10 max-lg:flex-wrap max-lg:gap-x-28 max-lg:gap-y-10 max-lg:pl-10'>
                <div className='flex flex-col gap-3 max-md:gap-2' id='contact'>
                    <h1 className="font-[Newsreader] text-4xl">
                        Contact
                    </h1>
                    <Copyable 
                        icon={<FontAwesomeIcon icon={['fas', 'fa-envelope']} className='mr-2'/>}
                        text='alexanderlegia4@gmail.com'
                        variant='white'
                    />
                    <Copyable 
                        icon={<FontAwesomeIcon icon={['fas', 'fa-phone']} className='mr-2'/>}
                        text='0483 814 381'
                        variant='white'
                    />
                    <Textlink
                        href='https://github.com/alexanderlegia4'
                        external={true}
                        variant='white'
                        text={
                            <>
                                <FontAwesomeIcon icon={['fab', 'fa-github']} className='mr-2'/>
                                alexanderlegia4
                            </>
                        }
                    />
                    <Textlink
                        href='https://www.linkedin.com/in/alexander-le-gia-5aa7b3452/'
                        external={true}
                        variant='white'
                        text={
                            <>
                                <FontAwesomeIcon icon={['fab', 'fa-linkedin-in']} className='mr-2'/>
                                Alexander Le Gia
                            </>
                        }
                    />
                </div>

                <div className='flex flex-col gap-3 max-md:gap-2'>
                    <h1 className="font-[Newsreader] text-4xl">
                        Sitemap
                    </h1>
                    <Textlink href='#home' variant='white' text='Home' />
                    <Textlink href='#about' variant='white' text='About' />
                    <Textlink href='#projects' variant='white' text='Projects' />
                    <Textlink href='#contact' variant='white' text='Contact' />
                </div>

                <div className='flex flex-col gap-3 max-md:gap-2'>
                    <h1 className="font-[Newsreader] text-4xl">
                        Other
                    </h1>
                    
                    <Textlink href='' variant='white' text='All projects' />

                    <Textlink 
                        variant='white'
                        external={true}
                        href={resume}
                        text="Resume"
                    />
                </div>
            </div>
                
            <div className='w-1/2 max-xl:w-3/8 max-lg:w-0'>
                <img src={footerBg} alt="Footer background" className='mask-l-from-50% mask-l-to-90% h-full overflow object-cover float-end'/>
            </div>
        </footer>
    );
}