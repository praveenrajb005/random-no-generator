const but=document.getElementById("btn");
const lab1=document.getElementById("mylb1");
const lab2=document.getElementById("mylb2");
const lab3=document.getElementById("mylb3");
const min=1;
const max=6;
let ran1;
let ran2;
let ran3;
but.onclick= function(){
 ran1=Math.floor(Math.random()*max)+min;
  ran2=Math.floor(Math.random()*max)+min;
   ran3=Math.floor(Math.random()*max)+min;
lab1.textContent= ran1;
lab2.textContent= ran2;
lab3.textContent= ran3;
}
