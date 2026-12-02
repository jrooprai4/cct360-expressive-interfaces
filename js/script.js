// welcome page

const welcomePage = document.getElementById("welcome-overlay");
const welcomeSticky = document.getElementById("welcome-sticky")

welcomeSticky.addEventListener("click", () => {
    // hide welcome page
    welcomePage.classList.add("hidden");    
});


// -----------------------------------------------------------------------------------------------------------------------

// whiteboard functionality

const canvas = document.getElementById("whiteboard");
const ctx = canvas.getContext("2d");

// getting canvas dimensions
function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
}
resizeCanvas();

// drawing
let drawing = false;
ctx.strokeStyle = "rgb(32, 111, 238)";
ctx.lineWidth = 3;
ctx.lineCap = "round";

// when pointer is active
canvas.addEventListener("pointerdown", (e) => {
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
});

// when pointer is moved while active -> draw
canvas.addEventListener("pointermove", (e) => {
    // if not drawing, do nothing
    if (!drawing) return;

    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
});

// when pointer is released
canvas.addEventListener("pointerup", () => {
    drawing = false;
});

// when pointer is canceled (user leaves)
canvas.addEventListener("pointercancel", () => {
    drawing = false;
});

// clearing the board
document.getElementById("clear").addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});


// -----------------------------------------------------------------------------------------------------------------------

// draggable sticky notes

const stickies = document.querySelectorAll(".drag-sticky");

// drag functionality for all stickies
stickies.forEach((sticky) => {
    let stickyDrag = false;
    let stickyOffsetX = 0;
    let stickyOffsetY = 0;

    // when pointer is active
    sticky.addEventListener("pointerdown", (e) => {
        stickyDrag = true;
        const rect = sticky.getBoundingClientRect();  // sticky dimensions

        stickyOffsetX = e.clientX - rect.left;
        stickyOffsetY = e.clientY - rect.top;

        sticky.setPointerCapture(e.pointerId);  // set as capture target
    });

    // when pointer is moved while active
    sticky.addEventListener("pointermove", (e) => {
        // if not moving
        if (!stickyDrag) return;

        const parent = sticky.parentElement.getBoundingClientRect();  // moving sticky and pin together

        const x = e.clientX - parent.left - stickyOffsetX;
        const y = e.clientY - parent.top - stickyOffsetY;

        sticky.style.left = (x / parent.width * 100) + "%";
        sticky.style.top = (y / parent.height * 100) + "%";
    });

    // when pointer is released
    sticky.addEventListener("pointerup", () => {
        stickyDrag = false;
    });

    // when pointer is canceled
    sticky.addEventListener("pointercancel", () => {
        stickyDrag = false;
    });
});


// -----------------------------------------------------------------------------------------------------------------------

// polaroid opening and closing

const polaroids = document.querySelectorAll(".polaroid");
const overlays = document.querySelectorAll(".polaroid-overlay");

polaroids.forEach((polaroid, index) => {

    const overlay = overlays[index];
    const bigPolaroid = overlay.querySelector(".big-polaroid");

    // open corresponding overlay
    polaroid.addEventListener("click", () => {
        overlay.classList.remove("hidden");
    });

    // close overlay when clicking outside polaroid
    overlay.addEventListener("click", (e) => {
        // if clicked not inside polaroid
        if (!bigPolaroid.contains(e.target)) {
            overlay.classList.add("hidden");
        }
    });
});


// -----------------------------------------------------------------------------------------------------------------------

// opening and closing broken window from weird note click
// glitch effect for broken window when open for too long
// flicker effect for different note once weird note clicked and window closed

const note = document.getElementById("weird-note");
const doodles = document.getElementById("doodles");
const windowBox = document.getElementById("broken-window");
const closeBtn = document.getElementById("close-window");
const dialogue = document.getElementById("dialogue");

// open window when note is clicked
note.addEventListener("click", () => {
    windowBox.classList.remove("hidden");
    dialogue.textContent = "";
    startTyping();

    // enable glitch effect 15 seconds after window opens
    setTimeout(() => {
        windowBox.classList.add("glitch");
    }, 15000);
});

// close window
closeBtn.addEventListener("click", () => {
    windowBox.classList.add("hidden");
    clearTimeout(typingTimer);  // prevent background activity

    // change weird note to different note (doodles) so user can't do that again, since it's not supposed to be seen
    note.classList.add("hidden");
    doodles.classList.remove("hidden");
    doodles.classList.add("flicker");  // add flicker to doodles so it flickers now
});

// add/remove flicker when clicked
doodles.addEventListener("click", () => {
    if (doodles.classList.contains("flicker")) {
        doodles.classList.remove("flicker");
    }
    else {
        doodles.classList.add("flicker");
    }
});


// -----------------------------------------------------------------------------------------------------------------------

// message typing in broken window

const message = "...what are you doing here? " + "you're not supposed to see this. " + "please leave before it happens :,)";

let character = 0;
let typingTimer;

// function to start typing out message
function startTyping() {
    clearTimeout(typingTimer);  // clear any existing type timers
    character = 0;
    dialogue.textContent = "";

    // recursive typing function to type message one character at a time
    // keeps going until message is fully typed out
    function type() {
        if (character < message.length) {
            dialogue.textContent += message[character];
            character++;
            typingTimer = setTimeout(type, 100);  // recursive call after 100ms
        }
    }

    type();
}


// -----------------------------------------------------------------------------------------------------------------------

// dragging broken window
const drag = document.getElementById("window-drag");

let dragging = false;
let offsetX = 0;
let offsetY = 0;

// when pointer is active on bar/drag element (clicked down)
drag.addEventListener("pointerdown", (e) => {
    // prevent dragging when x button is clicked
    if (e.target.closest("button")) return;

    dragging = true;
    const rect = windowBox.getBoundingClientRect();  // position of broken window relative to viewport
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    // switch from center to positioning by pixel
    windowBox.style.transform = "none";
    windowBox.style.left = rect.left + "px";
    windowBox.style.top = rect.top + "px";

    // designate this element as capture target for future pointer events
    drag.setPointerCapture(e.pointerId);
});

// when pointer is moved while active
drag.addEventListener("pointermove", (e) => {
    // if not dragging
    if (!dragging) return;

    windowBox.style.left = (e.clientX - offsetX) + "px";
    windowBox.style.top =(e.clientY - offsetY) + "px";
});

// when pointer is released
drag.addEventListener("pointerup", () => {
    dragging = false;
});

// when pointer is canceled (user leaves)
drag.addEventListener("pointercancel", () => {
    dragging = false;
});
