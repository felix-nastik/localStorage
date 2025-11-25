let wishesList = JSON.parse(localStorage.getItem("wishes")) || [];

console.log(wishesList);

const listEl = document.querySelector('#wishList');
const inputEl = document.querySelector('#wishInput');
const btnEl = document.querySelector('#add-btn');

btnEl.addEventListener('click', () => {
    const text = inputEl.value.trim();
    
    if (!text) return

    // console.log(text);

    wishesList.push({
        id: Date.now(),
        text,
        done: false,
    });

    inputEl.value = "";

    save()
    render()

});

function save() {
    localStorage.setItem("wishes", JSON.stringify(wishesList));
}


function render() {
    listEl.innerHTML="";
    wishesList.forEach(element => {
        const li = document.createElement("li")
        li.className = element.done ? "done" : ""


        li.innerHTML=`
        <span>${element.text}</span>
        <button class="btn btn--done">Виконати</button>
        <button class="btn btn--delete">Видалити</button>
        `
        listEl.appendChild(li)


    });
}

render()