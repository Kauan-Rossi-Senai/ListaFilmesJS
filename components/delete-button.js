const DeleteButton = () =>{
    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-button");
    const icon = document.createElement("i");
    icon.classList.add("fa-solid");
    icon.classList.add("fa-trash");
    deleteButton.appendChild(icon);

    deleteButton.addEventListener('click', deletarFilme);

    return deleteButton;
}

const deletarFilme = (event) =>{
    const deleteButton = event.currentTarget;
    const filme = deleteButton.parentElement.parentElement;
    console.log(filme);
    filme.remove();

    return deleteButton;
}

export default DeleteButton