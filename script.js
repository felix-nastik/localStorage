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
    

    console.log(wishesList);
});

function save() {
    localStorage.setItem("wishes", JSON.stringify(wishesList));
}


