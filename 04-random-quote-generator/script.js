let arr=[
    {
        quote:`"A rose by any other name would smell as sweet."`,
        author:"William Shakespeare"
    },
    {
        quote:`"Eighty percent of success is showing up."`,
        author:"Woody Allen"
    },
    {
        quote:`"Frankly, my dear, I don't give a damn"`,
        author:"Rhett Butler"
    },
    {
        quote:`"Go ahead, make my day."`,
        author:"Harry Callahan"
    },
    {
        quote:`"He travels the fastest who travels alone."`,
        author:"Rudyard Kipling"
    },
    {
        quote:`"Hell has no fury like a woman scorned"`,
        author:"William Congreve"
    },
    {
        quote:`"I have always depended on the kindness of strangers."`,
        author:"Blanche Dubois"
    },
    {
        quote:`"I love the smell of napalm in the morning."`,
        author:"Lt. Kilgore"
    },
    {
        quote:`"If at first you don’t succeed, try, try again."`,
        author:"W. E. Hickson"
    },
    {
        quote:`"If you are going through hell, keep going."`,
        author:"Winston Churchil"
    }
]

function start()
{
    document.getElementById("quote1");
    document.getElementById("author1");
    let a=(arr[Math.floor(Math.random() * arr.length)]);
    quote1.innerHTML=a.quote;
    author1.innerHTML="-"+a.author;
}
console.log(a)
