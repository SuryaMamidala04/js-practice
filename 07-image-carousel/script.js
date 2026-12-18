let imgadd=["url('./images/brand-01.png')","url('./images/brand-02.png')","url('./images/brand-03.png')","url('./images/brand-04.png')","url('./images/brand-05.png')","url('./images/brand-06.png')","url('./images/brand-07.png')","url('./images/brand-08.png')",]
let div1=document.createElement('div');
div1.style.height="550px";
div1.style.width="100%";

let div2=document.createElement('div');
div2.style.height="150px";
div2.style.width="100%";

let img=document.createElement('img');
img.src="./images/tblogo.png";
img.style.margin="15px 15px 0px 15px";

let h1=document.createElement('h1');
h1.innerHTML="TECHNICAL HUB PARTNERS";
h1.style.color="#07bc0c";
h1.style.textAlign="center";
h1.style.fontFamily="Arial, Helvetica, sans-serif"

let div3=document.createElement('div');
div3.style.height="400px";
div3.style.width="100%";
div3.style.display="flex";
div3.style.justifyContent="center";
div3.style.alignItems="center";



let btn1=document.createElement('button');
btn1.style.height="50px";
btn1.style.width="50px";
btn1.style.backgroundColor="#008738";
btn1.style.color="white";
btn1.style.border="none";
btn1.style.borderRadius="50px";
btn1.innerHTML="<";
btn1.style.fontSize="25px";
btn1.style.margin="0px 30px 0px 0px";


let btn2=document.createElement('button');
btn2.style.height="50px";
btn2.style.width="50px";
btn2.style.backgroundColor="#008738";
btn2.style.color="white";
btn2.style.border="none";
btn2.style.borderRadius="50px";
btn2.innerHTML=">";
btn2.style.fontSize="25px";
btn2.style.margin="0px 0px 0px 30px";



let imgd=document.createElement('div');
imgd.style.height="300px";
imgd.style.width="350px";
imgd.style.backgroundColor="white";
imgd.style.border="solid 2px #008738"


let img1=document.createElement('img');
img1.src="./images/images.jpg";


let imgdiv=document.createElement('div');
imgdiv.style.height="250px";
imgdiv.style.width="300px";
imgdiv.style.backgroundColor="white";
imgdiv.style.backgroundImage="url(./images/images.jpg)";
imgdiv.style.backgroundRepeat="no-repeat";
imgdiv.style.backgroundSize="100% 100%"
imgdiv.style.border="sloid 2px red";
imgdiv.style.margin='20px 20px 20px 20px';




let body=document.body;
body.style.backgroundColor="#282f3a"
body.appendChild(div1);
div1.appendChild(div2);
div1.appendChild(div3);
div2.appendChild(img);
div2.appendChild(h1);


div3.appendChild(btn1);
div3.appendChild(imgd);
div3.appendChild(btn2);

imgd.appendChild(imgdiv);


let i=-1;
btn1.addEventListener('click', function prev()
{
    if(i==-1)
    {
        i=imgadd.length;
    }
    if(i==0)
    {
        i=imgadd.length-1;
        imgdiv.style.backgroundImage=imgadd[i];
    }
    else{
        i--;
        imgdiv.style.backgroundImage=imgadd[i];
    }
});

btn2.addEventListener('click', function prev()
{
    if(i==imgadd.length-1)
    {
        i=0;
        imgdiv.style.backgroundImage=imgadd[i];
    }
    else{
        i++;
        imgdiv.style.backgroundImage=imgadd[i];
    }
})
