const CheckButton = () =>{
    const checkButton = document.createElement("button");
    checkButton.classList.add("check-button");
    const icon = document.createElement("i");
    icon.classList.add("fa-solid");
    icon.classList.add("fa-check");
    checkButton.appendChild(icon);
    
    checkButton.addEventListener('click', assistirFilme);

    return checkButton;
}  

const assistirFilme = (event) => {
    const checkButton = event.currentTarget;
    const status = checkButton.parentElement.parentElement.querySelector("p");

    status.classList.toggle("assistido");

    if(status.classList[0] == "assistido")
        status.textContent = "Assistido";
    else
        status.textContent = "Não assistido";

    return checkButton;
}

export default CheckButton