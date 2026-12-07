export const headerMenuAnimations = () => {

    const nav = document.getElementById('nav');
    const indicator = document.getElementById('nav-indicator');
    const links = [...nav.querySelectorAll('.nav-link')];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let active = links.find(l => l.ariaCurrent === 'page') ?? links[0];

    function moveTo(el, animate = true) {

        const ease = 'cubic-bezier(.22, 1, .36, 1)';
        indicator.style.transition = animate && !reduceMotion
        ? `transform .5s ${ease}, width .5s ${ease}, height .5s ${ease}, opacity .2s`
        : 'none';

        indicator.style.width  = `${el.offsetWidth}px`;
        indicator.style.height = `${el.offsetHeight}px`;
        indicator.style.transform = `translate(${el.offsetLeft}px, ${el.offsetTop}px)`;
        indicator.style.opacity = '1';

        links.forEach(l => {
        const on = l === el;
        l.classList.toggle('text-white', on);
        l.classList.toggle('text-black', !on);
        });

    }

    links.forEach(link => {
        link.addEventListener('pointerenter', () => moveTo(link));
        link.addEventListener('focus', () => moveTo(link));
        link.addEventListener('click', e => {
        e.preventDefault();
        active?.removeAttribute('aria-current');
        active = link;
        link.setAttribute('aria-current', 'page');
        moveTo(link);
        });
    });

    nav.addEventListener('pointerleave', () => moveTo(active));
    nav.addEventListener('focusout', () => moveTo(active));

    document.fonts.ready.then(() => moveTo(active, false));
    window.addEventListener('resize', () => moveTo(active, false));
};


export const barAnimation = () => {

    const checkbox = document.getElementById('menu-toggle');
    const topBar = document.getElementById('top-bar');
    const middleBar = document.getElementById('middle-bar');
    const bottomBar = document.getElementById('bottom-bar');
    const navMenuSmScreen = document.getElementById("nav-small-screen")


    checkbox.addEventListener('click', (ev) => {
        const isChecked = ev.target.checked;

        topBar.classList.toggle('translate-y-[5.25px]', isChecked);
        topBar.classList.toggle('rotate-45', isChecked);

        middleBar.classList.toggle('opacity-0', isChecked);

        bottomBar.classList.toggle('-translate-y-[5.25px]', isChecked);
        bottomBar.classList.toggle('-rotate-45', isChecked);

        if(isChecked) {
            document.getElementById("bar-menu-wrapper").style.background = 'oklch(98.4% 0.014 180.72)';
            topBar.style.background = 'black';
            bottomBar.style.background = 'black';

            // Tampilkan navigasi menu di layar kecil
            navMenuSmScreen.classList.add("opacity-100");

        } else {
            document.getElementById("bar-menu-wrapper").style.background = 'oklch(27.4% 0.006 286.033)';
            topBar.style.background = 'white';
            bottomBar.style.background = 'white';

            navMenuSmScreen.classList.remove("opacity-100")
        }
    });
};


export const showRole = () =>{
    
    const daftarTeks = [
        "Web Developer . . .",
        "Software Engineer . . .",
    ];

};