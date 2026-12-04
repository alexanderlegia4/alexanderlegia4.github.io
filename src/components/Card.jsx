import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import defaultThumb from "../assets/default_thumb.png";

export default function Card({ image=defaultThumb, title='Untitled', description='An amazing description for an amazing project!', href }) {
    return (
        <a href={href} target='_blank' rel='noopener noreferrer'>
            <div className="p-6 border-2 border-(--green-1) bg-(--green-2) rounded-md flex flex-row gap-6 duration-300 group pointer-events-auto hover:-translate-y-2 hover:bg-(--green-1) hover:border-(--green-2) hover:opacity-100 group-hover:opacity-50 hover:shadow-xl hover:filter-none group-hover:blur-[2px]">
                <img src={image} alt="Thumbnail" className='rounded-md object-cover object-center w-1/3 h-auto aspect-square' />
                <div className='w-2/3'>
                        <span className='font-medium text-xl duration-300 underline decoration-[1.5px] decoration-transparent group-hover:decoration-(--green-5) group-hover:text-(--green-5)'>
                            {title} <FontAwesomeIcon icon={['fas', 'fa-arrow-up']} className='rotate-45 text-sm'/>
                        </span>
                    <p className='mt-2 group-hover:text-(--green-4)'>{description}</p>
                </div>
            </div>
        </a>
    );
}