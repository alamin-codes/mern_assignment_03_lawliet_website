


const mobileMenu = document.querySelector(".mobile_menu");
const openIcon = document.querySelector(".open_icon");
const closeIcon = document.querySelector(".close_icon");

function toggleMobileMenu() {
    mobileMenu.classList.toggle("active");

    // Swap icons
    openIcon.style.display = mobileMenu.classList.contains("active") ? "none" : "block";
    closeIcon.style.display = mobileMenu.classList.contains("active") ? "block" : "none";
}

// Add event listeners
openIcon.addEventListener("click", toggleMobileMenu);
closeIcon.addEventListener("click", toggleMobileMenu);



// _________/countDown\_________
const counters = document.querySelectorAll(".count h2");
let counted = false; // ensure animation runs only once

function startCount() {
    if (counted) return;
    counted = true;

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute("data-target");
            const count = +counter.innerText.replace("+", "");
            const increment = target / 100;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 30);
            } else {
                if (counter.getAttribute("data-plus") === "true") {
                    counter.innerText = target + "+";
                } else {
                    counter.innerText = target;
                }
            }
        };
        updateCount();
    });
}

// scroll detection
window.addEventListener("scroll", () => {
    const countsSection = document.querySelector(".counts");
    const sectionTop = countsSection.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (sectionTop < screenHeight - 50) { // adjust -50 for earlier trigger
        startCount();
    }
});




// _________/second step\_________
// const counters = document.querySelectorAll(".count h2");

// counters.forEach(counter => {
//     const updateCount = () => {
//         const target = +counter.getAttribute("data-target");
//         const count = +counter.innerText.replace("+", ""); // remove + while counting
//         const increment = target / 100;

//         if (count < target) {
//             counter.innerText = Math.ceil(count + increment);
//             setTimeout(updateCount, 30);
//         } else {
//             // যদি data-plus থাকে, + যোগ করো
//             if(counter.getAttribute("data-plus") === "true") {
//                 counter.innerText = target + "+";
//             } else {
//                 counter.innerText = target;
//             }
//         }
//     };
//     updateCount();
// });


//____________/first_step\__________

// const counters = document.querySelectorAll(".count h2");

// counters.forEach(counter => {
//     const updateCount = () => {
//         const target = +counter.getAttribute("data-target"); // final number
//         const count = +counter.innerText; // current number
//         const increment = target / 100; // change speed

//         if (count < target) {
//             counter.innerText = Math.ceil(count + increment);
//             setTimeout(updateCount, 30); // update every 30ms
//         } else {
//             counter.innerText = target; // make sure final number is exact
//         }
//     };
//     updateCount();
// });
