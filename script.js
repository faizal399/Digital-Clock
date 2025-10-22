// Get the HTML elements where we will display the time
let hrs = document.getElementById("hrs");
let min = document.getElementById("min");
let sec = document.getElementById("sec");
let AMPM = document.getElementById("AMPM");


//Get the current time
let currentTime = new Date();
console.log(currentTime)//Checking time and date 

//function to load and display the time
function loadtime() {
    currentTime = new Date(); // Create a new Date object to get the current time every second

    // Extract hours, minutes, and seconds from current time
    let hours = currentTime.getHours();
    let minutes = currentTime.getMinutes();
    let seconds = currentTime.getSeconds();

    // Determine AM or PM
    let period = hours >= 12 ? "PM" : "AM";
    // Convert 24-hour format to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12;
    // Add a "fade" class to animate when the time change
    [hrs, min, sec, AMPM].forEach(el => el.classList.add("fade"));

    setTimeout(() => {
        // Update the time after a short delay (300ms) for fade effect

        hrs.textContent = String(hours).padStart(2, "0");// show hours starting with 0
        min.textContent = String(minutes).padStart(2, "0");// show minutes starting with 0
        sec.textContent = String(seconds).padStart(2, "0");// show seconds starting with 0
        AMPM.textContent = period;  //show AM or PM

        // Remove the fade class after updating
        [hrs, min, sec, AMPM].forEach(el => el.classList.remove("fade"));
    }, 300);
}

// Call the function once to display the time immediately
loadtime();
// Update the time every second (1000ms)
setInterval(loadtime, 1000);