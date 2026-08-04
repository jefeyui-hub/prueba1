function crearEstrellaFugaz() {

    const estrella = document.createElement("div");

    estrella.classList.add("estrella-fugaz");

    document.body.appendChild(estrella);


    setTimeout(() => {
        estrella.remove();
    }, 3000);

}


crearEstrellaFugaz();