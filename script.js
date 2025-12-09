let cl=document.getElementById('clock');
setInterval(()=>{
    let date=new Date();
    cl.innerHTML=`Current Time:-${date.toLocaleTimeString()}`;

},1000)
let r=document.getElementById('red');
let y=document.getElementById('yellow');
let g=document.getElementById('green');
function traffic(){
    r.style.background="red";
    g.style.background="white";
    y.style.background="white";
    setTimeout(()=>{
    r.style.background="white";
    y.style.background="yellow";
    g.style.background="white";
    },2000);
    setTimeout(()=>{
    r.style.background="white";
    y.style.background="white";
    g.style.background="green";
    },3000);


}
setInterval(traffic,4000)
let display = document.getElementById("num");
let stop = document.getElementById("stop");

let count = 10;

let timer = setInterval(() => {
    display.innerHTML = count;
    count--;

    if (count < 5) {
        clearInterval(timer);
    }
}, 1000);

stop.addEventListener("click", () => {
    clearInterval(timer);
});



