const items = [
    {
        item: document.getElementById("div1"),
        content: document.getElementById("div1-cont"),
        icon: document.querySelector("#div1 i"),
    },
    {
        item: document.getElementById("div2"),
        content: document.getElementById("div2-cont"),
        icon: document.querySelector("#div2 i"),
    },
    {
        item: document.getElementById("div3"),
        content: document.getElementById("div3-cont"),
        icon: document.querySelector("#div3 i"),
    },
    {
        item: document.getElementById("div4"),
        content: document.getElementById("div4-cont"),
        icon: document.querySelector("#div4 i"),
    },
    {
        item: document.getElementById("div5"),
        content: document.getElementById("div5-cont"),
        icon: document.querySelector("#div5 i"),
    },
];

items.forEach(({ content }) => {
    content.style.display = "none";
});

items.forEach(({ item, content, icon }, index) => {
    item.addEventListener("click", () => {
        const isOpen = content.style.display === "block";

        items.forEach((other, otherIndex) => {
            if (otherIndex !== index) {
                other.content.style.display = "none";
                other.icon.classList.replace("fa-minus", "fa-plus");
            }
        });

        if (isOpen) {
            content.style.display = "none";
            icon.classList.replace("fa-minus", "fa-plus");
        } else {
            content.style.display = "block";
            icon.classList.replace("fa-plus", "fa-minus");
        }
    });
});