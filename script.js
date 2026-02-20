document.addEventListener("DOMContentLoaded", function () {

    
    document.getElementById("btnSaludo").addEventListener("click", function () {
        let nombre = document.getElementById("nombre").value;

        if (nombre === "") {
            document.getElementById("resultado").textContent = "Por favor escribe tu nombre.";
        } else {
            document.getElementById("resultado").textContent = "Hola " + nombre;
        }
    });

    document.getElementById("btnColor").addEventListener("click", function () {
        document.querySelector("body").style.background = "#e0aaff";
    });

  
    document.getElementById("btnMostrar").addEventListener("click", function () {
        document.getElementsByClassName("mensajeOculto")[0].style.display = "block";
    });

    
    document.getElementById("btnLista").addEventListener("click", function () {
        let elementos = document.querySelectorAll(".item");

        elementos.forEach(function (item) {
            item.style.color = "#6a0dad";
            item.style.fontWeight = "bold";
        });
    });

    document.getElementsByTagName("h1")[0].addEventListener("click", function () {
        this.style.color = "#9d4edd";
    });

   
    document.querySelector("#caja").addEventListener("click", function () {
        this.textContent = "La caja fue modificada";
    });

    
    document.getElementById("resultado").addEventListener("dblclick", function () {
        this.textContent = "";
    });

    
    document.querySelectorAll("button").forEach(function (btn) {
        btn.addEventListener("mouseover", function () {
            this.style.transform = "scale(1.1)";
        });

        btn.addEventListener("mouseout", function () {
            this.style.transform = "scale(1)";
        });
    });

});