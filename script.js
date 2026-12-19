// 1. grab the glass from the page


// 2. remember where the glass is (x and y)


// 3. when a key is pressed...
// 1. grab the glass from the page
const glass = document.querySelector(".magnifying-glass");
const website = document.querySelector("#website");
const favorite = document.querySelector("#favorite");
const music = document.querySelector("#music");
const food = document.querySelector("#food");
const gallery = document.querySelector("#gallery");
const stage = document.querySelector(".stage");

// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if (!event.key.includes("Arrow")) return;

    // b. update: change x and y
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    // c. limit: don't let them leave the desk
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    // d. move: put the glass at the new position
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";
    console.log(x, y)
    // e. check
if (x === website.offsetLeft && y === website.offsetTop) {
    website.classList.add("big");
    stage.classList.add("open-" + website.id);
} else{
        website.classList.remove("big")
        stage.classList.remove("open-" + website.id);
}
if (x === favorite.offsetLeft && y === favorite.offsetTop) {
    favorite.classList.add("big");
    stage.classList.add("open-" + favorite.id);
} else{
        favorite.classList.remove("big")
        stage.classList.remove("open-" + favorite.id);
}
if (x === music.offsetLeft && y === music.offsetTop) {
    music.classList.add("big");
    stage.classList.add("open-" + favorite-music);
} else{
        music.classList.remove("big")
        stage.classList.remove("open-" + favorite-music);
}
if (x === food.offsetLeft && y === food.offsetTop) {
    food.classList.add("big");
    stage.classList.add("open-" + food.id);
} else{
        food.classList.remove("big")
        stage.classList.remove("open-" + food.id);
}
if (x === gallery.offsetLeft && y === gallery.offsetTop) {
    gallery.classList.add("big");
    stage.classList.add("open-" + gallery.id);
} else{
        gallery.classList.remove("big")
        stage.classList.remove("open-" + gallery.id);
}
};