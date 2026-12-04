import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import defaultThumb from "../assets/default_thumb.png";

export default function Card({ image=defaultThumb, title='Untitled', description='An amazing description for an amazing project!', href }) {
    return (
        <div className="p-6 border-2 border-(--green-1) bg-(--green-3) rounded-md flex flex-row gap-6 duration-300 hover:-translate-y-2">
            <img src={image} alt="Thumbnail" className='rounded-md object-cover object-center w-1/3 h-auto aspect-square' />
            <div className='w-2/3'>
                <a href={href} className='font-medium text-xl hover:text-(--green-1) duration-300 underline decoration-[1.5px] decoration-transparent hover:decoration-(--green-1)' target='_blank' rel='noopener noreferrer'>
                    {title} <FontAwesomeIcon icon={['fas', 'fa-arrow-up']} className='rotate-45 text-sm'/>
                </a>
                <p className='mt-2'>{description}</p>
            </div>
        </div>
    );
}