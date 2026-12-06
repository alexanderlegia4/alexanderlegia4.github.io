import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

(async () => {
await loadSlim(tsParticles);
await tsParticles.load({
    id: "tsparticles",
    options: {
    "autoPlay": true,
    "clear": true,
    "detectRetina": true,
    "duration": 0,
    "fpsLimit": 60,
    "fullScreen": {
        "enable": false
    },
    "pauseOnBlur": true,
    "pauseOnOutsideViewport": false,
    "smooth": true,
    "interactivity": {
        "detectsOn": "canvas",
        "events": {
        "onHover": {
            "enable": true,
            "mode": "grab"
        },
        "onClick": {
            "enable": false,
            "mode": "push"
        },
        "resize": {
            "enable": true
        }
        },
        "modes": {
        "repulse": {
            "distance": 125,
            "duration": 0.45,
            "factor": 80,
            "speed": 1
        },
        "grab": {
            "distance": 155,
            "links": {
            "opacity": 0.7
            }
        },
        "bubble": {
            "distance": 145,
            "duration": 1.2,
            "opacity": 1,
            "size": 13.2
        },
        "connect": {
            "distance": 110,
            "links": {
            "opacity": 0.55
            },
            "radius": 100
        },
        "push": {
            "quantity": 5
        }
        }
    },
    "particles": {
        "paint": {
        "color": {
            "value": [
            "#6B9080",
            "#A4C3B2"
            ]
        }
        },
        "collisions": {
        "enable": false,
        "mode": "bounce",
        "overlap": {
            "enable": true,
            "retries": 0
        }
        },
        "links": {
        "enable": true,
        "color": "#6B9080",
        "distance": 155,
        "opacity": 0.36,
        "width": 1
        },
        "move": {
        "enable": true,
        "angle": {
            "offset": 0,
            "value": 90
        },
        "direction": "none",
        "random": true,
        "speed": 0.4,
        "straight": false,
        "outModes": {
            "default": "out"
        }
        },
        "number": {
        "value": 68,
        "density": {
            "enable": true,
            "width": 900,
            "height": 520
        },
        "limit": {
            "mode": "delete",
            "value": 220
        }
        },
        "opacity": {
        "value": 1,
        "animation": {
            "enable": false
        }
        },
        "rotate": {
        "value": 0,
        "animation": {
            "enable": false
        }
        },
        "shape": {
        "type": "circle"
        },
        "size": {
        "value": {
            "min": 2.31,
            "max": 5.5
        },
        "animation": {
            "enable": false
        }
        }
    }
    }
});
})();

export default function Particles() {
    return (
        <div id="tsparticles" className="mask-l-from-50% mask-l-to-95% overflow object-cover float-end w-3/4 h-[60dvh] max-sm:absolute max-sm:-z-10 max-sm:opacity-20 max-sm:mask-none"></div>
    );
}