let head=document.querySelector('.head');
head.style.width="500px";
head.style.height="100px";
head.style.margin="80px 0px 0px 350px";
// head.style.padding="10px";
head.style.displayflex="row";
head.style.backgroundColor="gray";
head.style.border="solid 1px gray";
console.log(head);

let circle1=document.querySelector('.circle1');
circle1.style.width="80px";
circle1.style.height="80px";
// circle1.style.margin="10px 0px 0px 25px";
circle1.style.borderRadius="50px";
circle1.style.backgroundColor="white";

let circle2=document.querySelector('.circle2');
circle2.style.width="80px";
circle2.style.height="80px";
// circle2.style.margin="10px 0px 0px 25px";
circle2.style.borderRadius="50px";
circle2.style.backgroundColor="white";



let circle3=document.querySelector('.circle3');
circle3.style.width="80px";
circle3.style.height="80px";
// circle3.style.margin="10px 0px 0px 25px";
circle3.style.borderRadius="50px";
circle3.style.backgroundColor="white";


let btn=document.querySelector('.btn');
btn.style.width="500px";
btn.style.height="50px";
btn.style.margin="25px 0px 0px 350px";


let btn1=document.querySelector('.btn1');
btn1.style.width="80px";
btn1.style.height="30px";

let btn2=document.querySelector('.btn2');
btn2.style.width="80px";
btn2.style.height="30px";

let btn3=document.querySelector('.btn3');
btn3.style.width="80px";
btn3.style.height="30px";

let h=document.querySelector('.h')
function red(){
    circle1.style.backgroundColor="red";
    circle2.style.backgroundColor="white";
    circle3.style.backgroundColor="white";
    h.style.color="red";
}

function yellow(){
    circle1.style.backgroundColor="white";
    circle2.style.backgroundColor="orange";
    circle3.style.backgroundColor="white";
    h.style.color="orange";
}

function green(){
    circle1.style.backgroundColor="white";
    circle2.style.backgroundColor="white";
    circle3.style.backgroundColor="green";
    h.style.color="green";
}