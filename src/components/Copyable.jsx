import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ToastContainer, toast, Slide } from 'react-toastify';

const variant_styles = {
    white: "text-(--green-5) hover:text-(--green-3)",
    black: "text-(--main-typo) hover:text-(--green-1)"
}

export default function Copyable({ icon, text, variant="black" }) {
    const clickToCopy = async () => {
        try {
            await navigator.clipboard.writeText({text}.text);
            toast.success(`Copied '${{text}.text}' to clipboard`, {
                position: "bottom-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: false,
                draggable: false,
                progress: undefined,
                theme: "light",
                transition: Slide,
                className: 'text-base',
            });
        } catch (error) {
            toast.error('Failed to copy', {
                position: "bottom-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: false,
                draggable: false,
                progress: undefined,
                theme: "light",
                transition: Slide,
                className: 'text-base',
            });
        }
    };

    return (
        <div className={`cursor-pointer duration-300 ${variant_styles[variant]}`}>
            <span onClick={clickToCopy}>{icon} {text} <FontAwesomeIcon icon={['far', 'fa-clone']} className='text-xs' /></span>
            <ToastContainer
                position="bottom-center"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss={false}
                draggable={false}
                pauseOnHover={false}
                theme="light"
                transition={Slide}
            />
        </div>
    );
}