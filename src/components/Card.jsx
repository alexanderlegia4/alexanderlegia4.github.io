import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function Card({ image, title='Untitled', description='An amazing description for an amazing project!', href }) {
    return (
        <a href={href} target='_blank' rel='noopener noreferrer'>
            <div className="p-6 h-full border-2 border-(--green-1) bg-(--green-2) rounded-md flex flex-row gap-6 duration-300 group pointer-events-auto hover:-translate-y-2 hover:bg-(--green-1) hover:border-(--green-2) hover:opacity-100 group-hover:opacity-50 hover:shadow-xl hover:filter-none max-sm:flex-col">
                {image ? <img src={image} alt="Thumbnail" className='rounded-md object-cover object-center w-1/3 h-auto aspect-square max-sm:w-auto max-sm:aspect-video max-lg:h-2/3 max-md:h-auto' /> : <div className='rounded-md object-cover object-center w-1/3 h-auto aspect-square max-sm:w-auto max-sm:aspect-video max-lg:h-2/3 max-md:h-auto bg-(--green-5) flex justify-center items-center text-center'>Thumbnail pending</div>}
                <div className='w-2/3 max-sm:w-auto'>
                        <span className='font-medium text-xl duration-300 underline decoration-[1.5px] decoration-transparent group-hover:decoration-(--green-5) group-hover:text-(--green-5)'>
                            {title} <FontAwesomeIcon icon={['fas', 'fa-arrow-up']} className='rotate-45 text-sm'/>
                        </span>
                    <p className='mt-2 group-hover:text-(--green-4) max-sm:mt-1'>{description}</p>
                </div>
            </div>
        </a>
    );
}