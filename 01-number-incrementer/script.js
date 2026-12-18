let a=0;
let btn1 =document.createElement('button');

let h1=document.createElement('h1');
h1.innerHTML="Number Counter";
h1.style.textAlign="center";

let div=document.createElement('div');


btn1.innerHTML="Increment";
btn1.style.padding="20px";
btn1.style.backgroundColor="green";
btn1.style.color="white";
btn1.style.border="none";
btn1.style.padding="35px"


let btn2 =document.createElement('button');
btn2.innerHTML="Decrement";
btn2.style.padding="20px";
btn2.style.backgroundColor="red";
btn2.style.color="white";
btn2.style.border="none";
btn2.style.padding="35px"

let btn3 =document.createElement('button');
btn3.innerHTML="Reset";
btn3.style.padding="20px";
btn3.style.backgroundColor="orange";
btn3.style.color="white";
btn3.style.padding="35px"
btn3.style.border="none";


let body=document.body;
body.appendChild(h1);
body.appendChild(div);
div.appendChild(btn1);
div.appendChild(btn2);
div.appendChild(btn3);
div.style.display="flex";
div.style.justifyContent="center";


let div1=document.createElement('div');
div.appendChild(div1);
div1.style.height="100px";
div1.style.width="100px";
div1.style.backgroundColor="blue";
div1.style.display="flex";
div1.style.justifyContent="center";

let p=document.createElement('p');
p.innerHTML=a;
p.style.color="white";
p.style.fontSize="30px";
div1.appendChild(p);

btn1.addEventListener('click', function incre()
{
    if(a<10)
    {
        a++;
        p.innerHTML=a;
    }
    else{
        p.innerHTML=a;
    }
});



btn2.addEventListener('click', function incre()
{
    if(a>-10)
        {
            a--;
            p.innerHTML=a;
        }
        else{
            p.innerHTML=a;
        }
});

btn3.addEventListener('click', function incre()
{
    a=0;
    p.innerHTML=a;
});
