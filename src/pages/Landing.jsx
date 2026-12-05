import { Link } from 'react-router';
import Hero from "../modules/Hero"
import Section from "../modules/Section"
import Projects from "../modules/Projects"
import Footer from "../modules/Footer"
import Button from "../components/Button"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import resume from "../assets/LEGIA-Resume.pdf"
import clr_logo from '../assets/clr_logo.svg'
import Card from "../components/Card"
import avThumb from "../assets/av_thumb.png"
import learnerThumb from "../assets/learner_thumb.png"
import airblockThumb from "../assets/airblock_thumb.png"


export default function Landing() {
	return (
		<div className="min-h-screen relative">
		<Hero 
			title="Hi, I'm Alex"
			bio="Aspiring engineer interested in software development with experience in Audio/Visual technology."
			actions={
			<>
				<Button text={"Projects"} variant={"primary"} href={"#projects"} />
				<Button text={"Contact me"} variant={"secondary"} href={"#contact"} />
			</>
			}
		/>
		<Section 
			heading="About"
			body={
			<>
				As an aspiring engineer, I've always enjoyed software development as a way to explore how technology can be used to solve real-world problems.
				From simple games in Scratch to entire full-stack applications, I want to continue developing my engineering skills through university and other personal projects.
				<br /><br />
				I’m now looking to branch out into mechatronics - the intersection of mechanical, electrical and software engineering. Through this, I want to explore how innovations can interact with the world, and possibly help us lead better lives.
				<br /><br />
				Having just graduated Year 12, I'm still exploring where I want to take my interests and how they might translate into a future career.
				<br /><br />
				In my spare time, I’m usually climbing, cubing or singing my heart out in my room.
			</>
			}
			actions={
			<>
				<Button text={"View resume"} href={resume} external={true} icon={<FontAwesomeIcon icon={['fas', 'fa-arrow-up']} className='rotate-45 text-sm'/>} />
			</>
			}
			image={<img src={clr_logo} alt="Colour logo" className='w-96 h-auto'/>}
		/>
		<Projects 
            viewAllHref={
                <>
                    <Link 
                        to={'/projects'}
                        className='cursor-pointer duration-300 underline decoration-[1.5px] decoration-transparent text-(--main-typo) hover:text-(--green-1) hover:decoration-(--green-1)'
                    >
                        View all projects <FontAwesomeIcon icon={['fas', 'fa-arrow-right']} className="text-sm"/>
                    </Link>
                </>
            }
			cards={
                <>
				<Card 
					image={avThumb}
					href='https://github.com/alexanderlegia4/digital-avcrew-runsheet'
					title='Digital AV Crew Run Sheet'
					description='A digitized and synchronised run sheet, highlighting the current step during an event. Crew members can follow along with event administrators and view relevant instructions.'
                    />
				<Card 
					image={learnerThumb}
					href='https://github.com/alexanderlegia4/learnerhours-pwa'
					title='Learner Hours PWA'
					description='Confidentially record and keep track of the hours driven on Ls. Enter the date and start/end times of driving sessions. Data is saved to the browser, enhancing privacy.'
                    />
				<Card 
					href='https://github.com/alexanderlegia4/gesture-controlled-mouse'
					title='Gesture Controlled Mouse'
					description='Uses MediaPipe hand landmark detection and OpenCV to interpret hand movements and control the computer mouse in real time.'
                    />
				<Card 
					image={airblockThumb}
					href='https://github.com/alexanderlegia4/airblockWebsite'
					title="Airblock Website Clone"
					description="An educational tutorial website on the Makeblock Airblock product. Worked on the home page while other contributors created the other pages."
                    />            
			</>
			}
		/>
		<Footer />
		</div>
	)
}