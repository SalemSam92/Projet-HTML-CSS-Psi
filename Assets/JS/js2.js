const form = document.getElementById("form")
const formInfo = document.querySelector(".form-info")
const button = document.getElementById("btn1")
const nav = document.getElementById("nav")
const menuBurger = document.getElementById("burger-menu")
const popUp = document.getElementById("pop-up")
const popUpContainner = document.querySelector(".pop-up-containner")
const popUpClose = document.querySelector(".close-window")
const btnConfirm = document.getElementById("confirm")
const showBtn = document.querySelector(".show-buttons")
const btnValidation = document.querySelector(".validation")
const btnUpdate = document.querySelector(".update")
const popUpContainnerClose = document.querySelector(".close-window")



// Ne jamais mettre un addEventListener dans un autre addEventListener !!

menuBurger.addEventListener("click", () => {
    nav.classList.toggle("show-nav")

});

form.addEventListener("submit", (e) => {
    e.preventDefault()
    popUp.style.display = "flex"
    showBtn.style.display = "none"


});

btnConfirm.addEventListener("click", () => {
    const inputlastname = document.getElementById("lastname").value;
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const select = document.getElementById("select-langage").value;
    const textarea = document.getElementById("textarea").value;
    displayPopup(inputlastname, name, email, select, textarea)
})

popUpClose.addEventListener("click", () => {
    popUp.style.display = "none"
});

function displayPopup(inputlastname, name, email, select, textarea) {
    popUp.style.display = "flex"
    popUpContainner.style.display = "flex"
    popUpContainner.style.alignItems = "center";
    popUpContainner.justifyContent = "center";
    popUpContainner.style.flexDirection = "column"
    popUpContainner.style.display = "flex"

    popUpContainner.innerHTML =
        `   
            <p>Votre nom : ${inputlastname} </p>
            <p>Votre prénom : ${name} </p>
            <p>Votre email : ${email} </p>
            <p>Votre choix de language : ${select}</p>
            <p>Vos remarques : ${textarea}</p>
            
            `
    popUpContainner.appendChild(showBtn).style.display = "flex"
}


btnUpdate.addEventListener("click", () => {
    popUpContainner.innerHTML = ""
    const newLastname = document.createElement("input")
    const newName = document.createElement("input")
    const NewEmail = document.createElement("input")
    const NewSelect = document.createElement("input")
    const NewTextArea = document.createElement("input")

    const divBtn = document.createElement('div')
    divBtn.classList.add("show-buttons")

    const newButonRemove = document.createElement('button')
    newButonRemove.textContent = "Annuler"
    newButonRemove.classList.add("btn-remove")

    const newButonValidate = document.createElement('button')
    newButonValidate.textContent = "Valider"
    newButonValidate.classList.add("validation")

    divBtn.appendChild(newButonValidate)
    divBtn.appendChild(newButonRemove)

    newLastname.setAttribute("type", "text");
    newName.setAttribute("type", "text");
    NewEmail.setAttribute("type", "email");
    NewSelect.setAttribute("type", "text");
    NewTextArea.setAttribute("type", "text");


    popUpContainner.append(newLastname, newName, NewEmail, NewSelect, NewTextArea, divBtn)


    newButonValidate.addEventListener("click", () => {
        
        const inputlastname = newLastname.value;
        const name = newName.value;
        const email = NewEmail.value;
        const select = NewSelect.value;
        const textarea = NewTextArea.value;
        displayPopup(inputlastname, name, email, select, textarea)

    })

    newButonRemove.addEventListener("click", () => {
        onclick = location.reload()


    });

});









