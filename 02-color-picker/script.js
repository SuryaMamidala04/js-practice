function color(event)
{
    let code=event.target.value;
    let body=document.body;
    body.style.backgroundColor=`${code}`;
    let p1=document.createElement('p');
    body.appendChild(p1);
    p1.innerHTML="Color code"+code;
    body.style.display="flex";
    body.style.justifyContent='center';
    body.style.flexDirection="Column";
    body.style.alignItems="center"
    event.target.Reset();
}