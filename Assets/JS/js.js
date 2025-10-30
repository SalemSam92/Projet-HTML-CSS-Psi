const icons = document.querySelectorAll(".box-img" )
const links = document.querySelectorAll(".presentation-langage")
const section2 = document.querySelector(".section2")
const showlangageInfo = document.querySelector(".show-langage-info")
const buttonClose = document.getElementById("close")
const textLangageInfo1 = document.getElementById("presentation-langage1")
const textLangageInfo2 = document.getElementById("presentation-langage2")
const textLangageInfo3 = document.getElementById("presentation-langage3")
const textLangageInfo4 = document.getElementById("presentation-langage4")
const nav = document.getElementById("nav")
const menuBurger =document.getElementById("burger-menu")

// icons.forEach(icon => {
//     icon.addEventListener("click", () => {
//         icon.classList.toggle("icon-section1")
//     })
// })

links.forEach(link => {
    link.addEventListener("click", () => {
        link.classList.add("show-langage-info")
        showlangageInfo.style.display = "flex"
        showlangageInfo.style.justifyContent = "space-between"
        section2.style.display = "none"
    })

    if (textLangageInfo1.addEventListener("click", () => {
        showlangageInfo.innerHTML =
            `
    <img src="./Assets/Imgs/HTML5 logo.png" alt="logo HTML5">
    <p> 
        <button type="reset" id="close" onclick="location.reload()">&#9747;</button> <br><br>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse quos voluptatum repudiandae officia sed. Hic
                 similique earum perspiciatis delectus doloribus quidem laudantium ut ipsa suscipit, corrupti mollitia recusandae assumenda eos.
                At unde error voluptatibus. Atque, voluptates soluta, repellat ducimus numquam, dolor voluptas recusandae 
                delectus maxime aperiam voluptatum! Doloremque recusandae doloribus praesentium reiciendis voluptatem itaque eaque nisi 
                architecto culpa, vel aspernatur!
                Eveniet nemo fugit accusantium sint ducimus iure. Laudantium vel sapiente vero libero impedit accusamus Modi, 
                quis minus atque. Culpa, error obcaecati? Modi exercitationem debitis quod eum qui eos alias nobis?
                Nostrum excepturi cum, beatae illo fugiat doloribus dolore omnis quam ab labore ipsa corrupti eligendi nobis 
                sunt veniam facere eum aliquam a nihil at quasi molestias soluta? Minus, vero. Similique!
                Eos at hic earum eum repellendus inventore praesentium illum ad iusto maiores molestiae, 
                similique provident corrupti voluptas magni, asperiores reprehenderit reiciendis corporis. Numquam, 
                animi repellat? Quos fugiat reiciendis facere. Tempore?</p>`
    }));
    else if (textLangageInfo2.addEventListener("click", () => {
        showlangageInfo.innerHTML = 
            ` <img src="./Assets/Imgs/CSS3 logo.png" alt="logo CSS3">
             <p> 
        <button type="reset" id="close" onclick="location.reload()">&#9747;</button> <br><br>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse quos voluptatum repudiandae officia sed. Hic
                 similique earum perspiciatis delectus doloribus quidem laudantium ut ipsa suscipit, corrupti mollitia recusandae assumenda eos.
                At unde error voluptatibus. Atque, voluptates soluta, repellat ducimus numquam, dolor voluptas recusandae 
                delectus maxime aperiam voluptatum! Doloremque recusandae doloribus praesentium reiciendis voluptatem itaque eaque nisi 
                architecto culpa, vel aspernatur!
                Eveniet nemo fugit accusantium sint ducimus iure. Laudantium vel sapiente vero libero impedit accusamus Modi, 
                quis minus atque. Culpa, error obcaecati? Modi exercitationem debitis quod eum qui eos alias nobis?
                Nostrum excepturi cum, beatae illo fugiat doloribus dolore omnis quam ab labore ipsa corrupti eligendi nobis 
                sunt veniam facere eum aliquam a nihil at quasi molestias soluta? Minus, vero. Similique!
                Eos at hic earum eum repellendus inventore praesentium illum ad iusto maiores molestiae, 
                similique provident corrupti voluptas magni, asperiores reprehenderit reiciendis corporis. Numquam, 
                animi repellat? Quos fugiat reiciendis facere. Tempore?</p>`
    }));
    else if (textLangageInfo3.addEventListener("click", () => {
        showlangageInfo.innerHTML =
            ` <img src="./Assets/Imgs/JavaScript-Logo2.png" alt="logo JavaScript">
             <p> 
                <button type="reset" id="close" onclick="location.reload()">&#9747;</button> <br><br>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse quos voluptatum repudiandae officia sed. Hic
                 similique earum perspiciatis delectus doloribus quidem laudantium ut ipsa suscipit, corrupti mollitia recusandae assumenda eos.
                At unde error voluptatibus. Atque, voluptates soluta, repellat ducimus numquam, dolor voluptas recusandae 
                delectus maxime aperiam voluptatum! Doloremque recusandae doloribus praesentium reiciendis voluptatem itaque eaque nisi 
                architecto culpa, vel aspernatur!
                Eveniet nemo fugit accusantium sint ducimus iure. Laudantium vel sapiente vero libero impedit accusamus Modi, 
                quis minus atque. Culpa, error obcaecati? Modi exercitationem debitis quod eum qui eos alias nobis?
                Nostrum excepturi cum, beatae illo fugiat doloribus dolore omnis quam ab labore ipsa corrupti eligendi nobis 
                sunt veniam facere eum aliquam a nihil at quasi molestias soluta? Minus, vero. Similique!
                Eos at hic earum eum repellendus inventore praesentium illum ad iusto maiores molestiae, 
                similique provident corrupti voluptas magni, asperiores reprehenderit reiciendis corporis. Numquam, 
                animi repellat? Quos fugiat reiciendis facere. Tempore?</p>`
    }));
    else (textLangageInfo4.addEventListener("click", () => {
        showlangageInfo.innerHTML =
              `<img src="./Assets/Imgs/logo php.png" alt="logo PHP">
             <p> 
                <button type="reset" id="close" onclick="location.reload()">&#9747;</button> <br><br>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse quos voluptatum repudiandae officia sed. Hic
                 similique earum perspiciatis delectus doloribus quidem laudantium ut ipsa suscipit, corrupti mollitia recusandae assumenda eos.
                At unde error voluptatibus. Atque, voluptates soluta, repellat ducimus numquam, dolor voluptas recusandae 
                delectus maxime aperiam voluptatum! Doloremque recusandae doloribus praesentium reiciendis voluptatem itaque eaque nisi 
                architecto culpa, vel aspernatur!
                Eveniet nemo fugit accusantium sint ducimus iure. Laudantium vel sapiente vero libero impedit accusamus Modi, 
                quis minus atque. Culpa, error obcaecati? Modi exercitationem debitis quod eum qui eos alias nobis?
                Nostrum excepturi cum, beatae illo fugiat doloribus dolore omnis quam ab labore ipsa corrupti eligendi nobis 
                sunt veniam facere eum aliquam a nihil at quasi molestias soluta? Minus, vero. Similique!
                Eos at hic earum eum repellendus inventore praesentium illum ad iusto maiores molestiae, 
                similique provident corrupti voluptas magni, asperiores reprehenderit reiciendis corporis. Numquam, 
                animi repellat? Quos fugiat reiciendis facere. Tempore?</p>`
    }));
});

buttonClose.addEventListener("click", () => {
    showlangageInfo.remove()
    section2.style.display = "flex"

});
menuBurger.addEventListener("click",()=>{
    nav.classList.toggle("show-nav")

})



