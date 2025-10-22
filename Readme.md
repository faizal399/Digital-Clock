# Digital Clock Project

A visually appealing digital clock built with **HTML, CSS, and JavaScript**.  
It displays the current **hours, minutes, seconds**, and **AM/PM**, updating every second with a smooth fade animation and responsive design.

---

## Features

- Displays **current time** in 12-hour format with **AM/PM**.
- Smooth **fade animation** for time changes.
- Fully **responsive**: works on desktops, tablets, and mobile devices.
- Styled with **modern gradient background** and digital clock styling.
- Easy to understand and modify for learning purposes.

---

## Demo

![Digital Clock Screenshot](Screenshot%202025-08-23%20114800.png)

---

## HTML Structure

```html
<div class="hero">
  <div class="container">
    <div class="clock">
      <span id="hrs" class="time">00</span>
      <span class="dot">:</span>
      <span id="min" class="time">00</span>
      <span class="dot">:</span>
      <span id="sec" class="time">00</span>
      <span id="AMPM" class="time"></span>
    </div>
  </div>
</div>

.hero → full-page background container. .container → positions the clock in the
center with responsive design. .clock → digital clock box with rounded corners
and blur effect.

<span>
  → separate elements for hours, minutes, seconds, and period (AM/PM).</span
>
```

## CSS (Design & Responsiveness)

- Uses linear gradient background for hero section.

- .clock styled with semi-transparent background, blur effect, and flexbox alignment.

- .fade class provides smooth transition when numbers change.

- Responsive styles with @media queries ensure clock looks good on smaller screens.

```css
.clock span {
  font-size: 80px;
  text-align: center;
}
.time {
  transition: opacity 0.3s ease;
}
.fade {
  opacity: 0.5;
  transition: opacity 0.3s ease;
}
```

## JavaScript (Clock Logic)

- Fetches current time using Date() object.

- Converts 24-hour format to 12-hour format.

- Determines AM or PM based on hour.

- Updates DOM elements (hrs, min, sec, AMPM) every second.

- Adds and removes .fade class for smooth number animation.

```javascript
function loadtime() {
  let currentTime = new Date();
  let hours = currentTime.getHours();
  let minutes = currentTime.getMinutes();
  let seconds = currentTime.getSeconds();
  let period = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  [hrs, min, sec, AMPM].forEach((el) => el.classList.add("fade"));

  setTimeout(() => {
    hrs.textContent = String(hours).padStart(2, "0");
    min.textContent = String(minutes).padStart(2, "0");
    sec.textContent = String(seconds).padStart(2, "0");
    AMPM.textContent = period;

    [hrs, min, sec, AMPM].forEach((el) => el.classList.remove("fade"));
  }, 300);
}

loadtime();
setInterval(loadtime, 1000);
```

## How It Works

- Initialization: On page load, the script selects the hour, minute, second, and AM/PM elements.

- Fetch Current Time: Date() object gets current hours, minutes, and seconds.

- Format Time: Converts 24-hour format to 12-hour format and decides AM or PM.

- Animate Update: Adds .fade class, waits 300ms, updates the numbers, removes .fade.

- Repeat: setInterval updates every second, keeping the clock accurate.

## Author

**[Faizal](https://www.linkedin.com/in/faizal-sheikh-187648hu/)**

- 🎓 Currently pursuing **BCA (Bachelor of Computer Applications) 3rd year**
- 💻 Learning **JavaScript, HTML, CSS, C++**, and **web development**
- 🌐 Interested in building **interactive web apps and projects**
- 🔗 [LinkedIn Profile](https://www.linkedin.com/in/faizal-sheikh-187648hu/)
- 📧 Email: faizalsheikh399@gmail.com

