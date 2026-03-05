let randomNumber = Math.floor(Math.random * 100);
let form = document.querySelector("form");
let label = document.querySelector("label");
let input = document.querySelector("input").value;



form.addEventListener("submit", (el)=>{
    el.preventDefault();
    if(input == randomNumber)
    {
        alert("Угадал");
    }
    else if(input < randomNumber)
    {
        label.textContent = 'Больше';
    }
    else if(input > randomNumber)
    {
        label.textContent = 'Меньше';
    }
})

// -----------2
let 