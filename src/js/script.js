import { headerMenuAnimations, barAnimation, showRole } from "./components/animation.js";
import { pointerEffect } from "./pointerEffect.js";

headerMenuAnimations();
barAnimation();
pointerEffect();

if(window.innerWidth < 500) {
    document.getElementById("download-cvicon").src = './public/assets/icons/download.svg';
};


showRole();