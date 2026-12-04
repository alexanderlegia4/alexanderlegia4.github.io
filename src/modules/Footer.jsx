import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import footerBg from '../assets/footer_bg.svg'
import resume from '../assets/LEGIA-Resume.pdf'
import Link from '../components/Link';
import Copyable from '../components/Copyable';

export default function Footer() {
    return (
        <footer className="h-70 bg-(--green-1) text-(--green-5) flex flex-row justify-between">
            <div className='flex flex-row gap-35 pl-12 pt-12 w-1/2'>
                <div className='flex flex-col gap-3' id='contact'>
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
                    <Link
                        href='https://github.com/alexanderlegia4'
                        external={true}
                        variant='white'
                        text={
                            <>
                                <FontAwesomeIcon icon={['fab', 'fa-github']} className='mr-2'/>
                                alexanderlegia4 <FontAwesomeIcon icon={['fas', 'fa-arrow-up']} className='rotate-45 text-xs'/>
                            </>
                        }
                    />
                    <Link
                        href='https://www.linkedin.com/in/alexander-le-gia-5aa7b3452/'
                        external={true}
                        variant='white'
                        text={
                            <>
                                <FontAwesomeIcon icon={['fab', 'fa-linkedin-in']} className='mr-2'/>
                                Alexander Le Gia <FontAwesomeIcon icon={['fas', 'fa-arrow-up']} className='rotate-45 text-xs'/>
                            </>
                        }
                    />
                </div>

                <div className='flex flex-col gap-3'>
                    <h1 className="font-[Newsreader] text-4xl">
                        Sitemap
                    </h1>
                    <Link href='#home' variant='white' text='Home' />
                    <Link href='#about' variant='white' text='About' />
                    <Link href='#projects' variant='white' text='Projects' />
                    <Link href='#contact' variant='white' text='Contact' />
                </div>

                <div className='flex flex-col gap-3'>
                    <h1 className="font-[Newsreader] text-4xl">
                        Other
                    </h1>
                    
                    <Link href='' variant='white' text='All projects' />

                    <Link 
                        variant='white'
                        external={true}
                        href={resume}
                        text={
                            <>
                                <span>Resume </span>
                                <FontAwesomeIcon icon={['fas', 'fa-arrow-up']} className='rotate-45 text-xs'/>
                            </>
                        }
                    />
                </div>
            </div>
                
            <div className='w-1/2'>
                <img src={footerBg} alt="Footer background" className='mask-l-from-50% mask-l-to-90% h-full overflow object-cover float-end'/>
            </div>
        </footer>
    );
}