import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import { library } from "@fortawesome/fontawesome-svg-core";

import { faArrowRight, faUpRightFromSquare, faArrowUp, faPhone, faLink, faEnvelope} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
import { faClone } from '@fortawesome/free-regular-svg-icons';

library.add(faArrowRight, faUpRightFromSquare, faArrowUp, faEnvelope, faGithub, faLinkedinIn, faPhone, faLink, faClone);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
