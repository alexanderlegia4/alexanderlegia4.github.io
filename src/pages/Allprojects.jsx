import Footer from "../modules/Footer";
import Projectrow from "../components/Projectrow";

export default function Allprojects() {    
    return (
        <div className="min-h-screen relative">
            <div className="p-18 max-md:p-6 max-lg:p-10">
                <h1 className="text-(--main-typo) text-4xl font-semibold">
                    All projects
                </h1>
                <table className="w-full border-(--green-1)/40 border-2 shadow-xl rounded-sm border-separate border-spacing-0 mt-4 table-fixed max-lg:shadow-none">
                    <thead>
                        <tr>
                            <th className="w-1/16 border-b border-(--green-3) text-(--main-typo) font-medium text-xl">Year</th>
                            <th className="w-4/16 border-b border-(--green-3) text-(--main-typo) font-medium text-xl">Name</th>
                            <th className="w-4/16 border-b border-(--green-3) text-(--main-typo) font-medium text-xl max-lg:hidden!">Made at</th>
                            <th className="w-3/16 border-b border-(--green-3) text-(--main-typo) font-medium text-xl">Built with</th>
                            <th className="w-4/16 border-b border-(--green-3) text-(--main-typo) font-medium text-xl">Link</th>
                        </tr>
                    </thead>
                    <tbody>
                        <Projectrow 
                            year="2026"
                            name="Gesture Controlled Mouse"
                            where=""
                            built="Python, MediaPipe, OpenCV"
                            link="https://github.com/alexanderlegia4/gesture-controlled-mouse"
                        />
                        <Projectrow 
                            year="2026"
                            name="Digital AV Crew Run Sheet"
                            where="Sydney Distance Education High School (Assignment)"
                            built="HTML, CSS, JS, Python Flask"
                            link="https://github.com/alexanderlegia4/digital-avcrew-runsheet"
                        />
                        <Projectrow 
                            year="2026"
                            name="Learner Hours PWA"
                            where="Sydney Distance Education High School (Assignment)"
                            built="HTML, CSS, JS"
                            link="https://github.com/alexanderlegia4/learnerhours-pwa"
                        />
                        <Projectrow 
                            year="2026"
                            name="NSW Opal Travel Data Dashboard"
                            where="Sydney Distance Education High School (Assignment)"
                            built="Excel, Tableau"
                            link="https://public.tableau.com/views/Dashboard_17739932671740/DataDashboard"
                        />
                        <Projectrow 
                            year="2026"
                            name="Fictional data study of employee wellbeing"
                            where="Sydney Distance Education High School (Assignment)"
                            built="Microsoft Forms, Excel, Python, Pandas, Numpy, Matplotlib"
                            link=""
                        />
                        <Projectrow 
                            year="2025"
                            name="Smart Home Mechatronic System"
                            where="Sydney Distance Education High School (Assignment)"
                            built="Python, Micro:Bit"
                            link="https://youtu.be/8BVheDwDZRE"
                        />
                        <Projectrow 
                            year="2024"
                            name="Airblock Website Clone"
                            where="Corpus Christi College Maroubra (Assignment)"
                            built="HTML, CSS, JS"
                            link="https://github.com/alexanderlegia4/airblockWebsite"
                        />
                        <Projectrow 
                            year="2024"
                            name="Potato Jump"
                            where="Corpus Christi College Maroubra (Assignment)"
                            built="GameMaker Language"
                            link="https://gx.games/games/zl3co4/potato-jump/tracks/5f3249b8-e96f-4a0a-b4bd-6852f7c1a910/"
                        />
                    </tbody>
                </table>
            </div>

            
            <Footer />
        </div>
    );
}