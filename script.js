window.addEventListener("scroll",()=>{
document.querySelectorAll(".reveal").forEach(el=>{
let top = el.getBoundingClientRect().top;
if(top < window.innerHeight-100){
el.classList.add("active");
}
});
});


document.querySelector(".menu-toggle").onclick = () =>{
document.querySelector(".menu").classList.toggle("active");
}





let slides = document.querySelectorAll(".slide");
let index = 0;

function autoSlide(){

slides[index].classList.remove("active");

index++;

if(index >= slides.length){
index = 0;
}

slides[index].classList.add("active");

}

setInterval(autoSlide,4000);










let counters = document.querySelectorAll(".counter");

let observer = new IntersectionObserver(entries =>{

entries.forEach(entry =>{

if(entry.isIntersecting){

let counter = entry.target;
let target = +counter.getAttribute("data-target");
let count = 0;

let update = ()=>{
let speed = target / 100;
count += speed;

if(count < target){
counter.innerText = Math.floor(count);
requestAnimationFrame(update);
}else{
counter.innerText = target + "+";
}

}

update();
observer.unobserve(counter);

}

});

},{threshold:0.6});

counters.forEach(counter=>{
observer.observe(counter);
});







function bookProperty(name, location, price){

// store data in localStorage
localStorage.setItem("propertyName", name);
localStorage.setItem("propertyLocation", location);
localStorage.setItem("propertyPrice", price);

// redirect to booking page
window.location.href = "booking.html";
}








const buttons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".card");

buttons.forEach(btn=>{
btn.addEventListener("click", ()=>{

document.querySelector(".filters .active").classList.remove("active");
btn.classList.add("active");

let filter = btn.getAttribute("data-filter");

cards.forEach(card=>{
let category = card.getAttribute("data-category");

if(filter === "all" || filter === category){
card.style.display = "block";
}else{
card.style.display = "none";
}

});

});
});













