let a = 1;
let n = 0;
let arr = [];
function fun() {
    let div = document.createElement("div");
    div.style.width = "100%";

    let colors = [
        "#ff9a9e", "#fad0c4", "#fbc2eb", "#a18cd1", "#b3ffab",
        "#ffe6fa", "#ffcfdf", "#f6d365", "#96e6a1", "#d4fc79",
        "#84fab0", "#8fd3f4", "#f6d365", "#f093fb", "#f5576c",
        "#f093fb", "#ff758c", "#93a5cf", "#ff96f9", "#f3a683",
        "#f7d794", "#778beb", "#e77f67", "#cf6a87", "#574b90"
    ];
    let color = Math.floor(Math.random() * colors.length + 1);
    let child1 = document.getElementsByClassName("child1")[0];


    let data = document.getElementById("data").value;

    console.log(arr);
    let b = arr.find(check);
    function check(word) {
        if (data == word) {
            return word;
        }
    }
    if (b != data) {

        if (a == 1) {
            let hd = document.createElement('h1');
            hd.innerHTML = "Existing List";
            hd.style.textAlign = "center"
            child1.appendChild(hd);
            a = 0;
        }
        if (data == "") {
            alert("Enter data");
            return;
        }
        let button = document.createElement("button");
        let edit = document.createElement("button");
        button.innerHTML = "REMOVE";
        button.style.height = "100%";
        button.style.width = "75px";
        edit.innerHTML = "EDIT";
        edit.style.height = "100%";
        edit.style.width = "75px";
        div.setAttribute("class", "datadiv");
        child1.appendChild(div);
        let innerdiv1 = document.createElement("div");
        let innerdiv2 = document.createElement("div");
        let innerdiv3 = document.createElement("div");
        innerdiv1.style.margin = "0px";
        innerdiv1.style.height = "100%";
        innerdiv2.style.height = "100%";
        innerdiv3.style.height = "100%";
        innerdiv1.appendChild(edit);
        innerdiv2.innerHTML = data;
        arr.push(data);
        innerdiv2.setAttribute('id', 'pdata');

        innerdiv3.appendChild(button);
        div.appendChild(innerdiv1);
        div.appendChild(innerdiv2);
        div.appendChild(innerdiv3);
        innerdiv1.style.display = "flex";
        innerdiv3.style.display = "flex";
        edit.style.margin = "0px";
        button.style.margin = "0px";
        button.addEventListener("click", function fun2() {
            let data3 = document.getElementById('pdata').value;
            let index = arr.indexOf(`${data3}`);
            arr.splice(index, 1);
            console.log(arr);
            div.remove();
        })
        edit.addEventListener("click", function fun() {
            let data2 = prompt("ENTER EDITED TEXT");
            if (data2 == "") {
                alert("Enter data");
                return;
            }
            else {
                let data3 = document.getElementById('pdata');
                console.log(data3);
                let c = arr.find(check);
                function check(word) {
                    if (data2 == word) {
                        return word;
                    }
                }
                if (data2 != c) {
                    let index = arr.indexOf(`${c}`)
                    arr.splice(index, 1);
                    innerdiv2.innerHTML = data2;
                    arr.push(data2);
                    console.log(arr);
                }
                else {
                    alert('Already existing edit');
                }
            }
        })
        edit.style.backgroundColor = colors[color];
        button.style.backgroundColor = colors[color];
        innerdiv2.style.backgroundColor = colors[color];
        div.style.backgroundColor = colors[color];
        button.style.borderRight = "none";
        button.style.borderTop = "none";
        button.style.borderBottom = "none";
        edit.style.borderTop = "none";
        edit.style.borderBottom = "none";
        edit.style.borderLeft = "none";
    }
    else {
        alert("Already existing array");
    }
}