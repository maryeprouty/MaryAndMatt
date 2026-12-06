const CYCLE_LOOP = [0, 1, 2, 1, 2, 0];

function init() {
    const canvas = document.getElementById("bijou");
    const ctx = canvas.getContext("2d");
    const bijouButton = document.querySelector(".bijou-button");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let currentLoopIndex = 0;
    let animationTimeout;
    let imageLoaded = false;
    let animationRunning = false;

    function setCanvasSize() {
        const isSmallScreen = window.matchMedia("(max-width: 440px)").matches;
        const size = isSmallScreen ? 280 : 400;
        canvas.width = size;
        canvas.height = size / 2;
        canvas.style.width = `${size}px`;
        canvas.style.height = `${size / 2}px`;
    }

    function drawFrame() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.imageSmoothingEnabled = false;
        const scale = canvas.height * 0.72 / 36;
        const width = 32 * scale;
        const height = 36 * scale;
        ctx.drawImage(spriteSheet,
            CYCLE_LOOP[currentLoopIndex] * 32, 0, 32, 36,
            (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
        currentLoopIndex = (currentLoopIndex + 1) % CYCLE_LOOP.length;
        if (animationRunning) {
            animationTimeout = window.setTimeout(drawFrame, 200);
        }
    }

    function startAnimation() {
        animationRunning = true;
        bijouButton.textContent = "Pause Bijou";
        if (imageLoaded) {
            drawFrame();
        }
    }

    function stopAnimation() {
        animationRunning = false;
        window.clearTimeout(animationTimeout);
        bijouButton.textContent = "Start Bijou grooming";
    }

    const spriteSheet = new Image();
    spriteSheet.src = "sprite-sheet-grooming.png";
    spriteSheet.onload = () => {
        imageLoaded = true;
        if (animationRunning) {
            drawFrame();
        }
    };

    setCanvasSize();
    window.matchMedia("(max-width: 440px)").addEventListener("change", setCanvasSize);

    if (reducedMotion.matches) {
        stopAnimation();
    } else {
        startAnimation();
    }

    bijouButton.addEventListener("click", () => {
        if (animationRunning) {
            stopAnimation();
        } else {
            startAnimation();
        }
    });
}

init();
