import CheckButton from "./components/check-button.js" 
import DeleteButton from "./components/delete-button.js"

const list = document.querySelector("[data-films-list]");
const button = document.querySelector("[data-button]")

button.addEventListener('click', (event) =>{
    event.preventDefault();
    let nome = document.querySelector("[data-input]");
    let genero = document.querySelector("[data-select]").value;

    if(nome.value != ""){
        let box = document.createElement("div");
        let title = document.createElement("h4");
        let subtitle = document.createElement("h5");
        let info = document.createElement("p");
        let buttonBox = document.createElement("div");

        box.classList.add("filme");
        buttonBox.classList.add("filme-buttons");

        title.textContent = nome.value;
        subtitle.textContent = genero;
        info.textContent = "Não assistido";

        box.appendChild(title);
        box.appendChild(subtitle);
        box.appendChild(info);
        buttonBox.appendChild(CheckButton());
        buttonBox.appendChild(DeleteButton());
        box.appendChild(buttonBox);
        list.appendChild(box);

    }

    nome.value = ""
})