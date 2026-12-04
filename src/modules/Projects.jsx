import Card from "../components/Card";
import Link from "../components/Link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import avThumb from "../assets/av_thumb.png"
import learnerThumb from "../assets/learner_thumb.png"
import airblockThumb from "../assets/airblock_thumb.png"

export default function Projects() {
    return (
        <section className="justify-start border-b border-(--green-3) p-18 gap-30" id="projects">
            <h1 className="text-(--main-typo) text-4xl font-semibold">
                Projects
            </h1>
            <div className="grid grid-cols-3 gap-6 mt-8 group pointer-events-none">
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
            </div>
            <Link 
                href="View"
                text={
                    <>
                        View all projects <FontAwesomeIcon icon={['fas', 'fa-arrow-right']} className="text-sm"/>
                    </>
                }
            />
        </section>       
    );
}