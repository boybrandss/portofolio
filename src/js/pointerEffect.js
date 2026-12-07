export function pointerEffect() {
    const main = document.getElementById("main-content");
    const active = document.getElementById("grid-active");

    let pointerX = 0, pointerY = 0;
    let x = 0, y = 0;

    main.addEventListener("pointermove", (e) => {
        pointerX = e.clientX;
        pointerY = e.clientY;
        active.style.opacity = 0.5;
    });

    main.addEventListener("pointerleave", () => {
        active.style.opacity = 0;
    });

    function loop() {
    const rect = main.getBoundingClientRect();
        x += (pointerX - rect.left - x) * 0.15;
        y += (pointerY - rect.top - y) * 0.15;
        active.style.setProperty("--x", x + "px");
        active.style.setProperty("--y", y + "px");
        requestAnimationFrame(loop);
    }

    loop();
};