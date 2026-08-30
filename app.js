const bodybg=document.querySelector("body");
const dark=document.getElementById("dark");
let isdark=false;
const orignal="url(image/hotelfed.webp)";
;
const darkbg=`linear-gradient(rgba(21, 2, 2, 0.6), rgba(13, 1, 1, 0.6)),
url("image/hotelfed.webp")
`;
function darkmode(){
    
    bodybg.style.backgroundImage=isdark? darkbg:orignal     
           isdark=!isdark;  
           }
 dark.addEventListener("click",darkmode);
 const sub=document.getElementById("sub");
 sub.addEventListener("click",(event)=>{
event.target.style.backgroundColor=" rgb(99, 165, 246)";
 });