function agregarTarea() {
    const input = document.getElementById("tareaInput");
    const lista = document.getElementById("lista");

    if (input.value !== "") {
        const li = document.createElement("li");
        li.textContent = input.value;
        lista.appendChild(li);

        input.value = "";
    }
}