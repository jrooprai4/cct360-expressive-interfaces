// welcome page

const welcomePage = document.getElementById("welcome-overlay");
const welcomeBtn = document.getElementById("welcome-btn");

welcomeBtn.addEventListener("click", () => {
    // hide welcome page
    welcomePage.classList.add("hidden");    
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


// -----------------------------------------------------------------------------------------------------------------------

// glitch effect for broken window

// setTimeout(() => {
//     windowBox.classList.add("glitch");
// }, 5000);

// closeBtn.addEventListener("click", () => {

//   windowBox.classList.add("hidden");

//   // Change the original notegraph
//   note.src = "assets/blank-note.png";

//   // Remember that the user visited
//   sessionStorage.setItem("visitedBrokenPage", "true");

// });