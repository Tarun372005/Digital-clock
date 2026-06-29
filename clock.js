let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September",  "October", "November", "December"];
let days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

let hours = document.getElementById("hrs");
let minuets = document.getElementById("mins");
let second = document.getElementById("sec");
let day = document.getElementById("day");
let month = document.getElementById("mon");
let year = document.getElementById("year");
let date = document.getElementById("dat");
let ampm = document.getElementById("am-pm");

setInterval(()=>{
let time = new Date
hours.innerHTML = (time.getHours()<10?"0":"") + time.getHours()
minuets.innerHTML = (time.getMinutes()<10?"0":"") + time.getMinutes()
second.innerHTML = (time.getSeconds()<10?"0":"") + time.getSeconds()
day.innerHTML = days[time.getDay()];
month.innerHTML = months[time.getMonth()];
year.innerHTML = time.getFullYear()
date.innerHTML = (time.getDate()<10?"0":"") + time.getDate()
ampm.innerHTML = time.getHours()>=12?"PM":"AM"
},1000)
