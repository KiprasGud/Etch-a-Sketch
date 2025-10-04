    let input = 16;
    createGrid(input);
    trackMouse();

    const button = document.querySelector("#myButton");

         button.addEventListener("click", function() {
             input = 999;
                while(input > 100){
                    input = prompt("Enter size of square (Max 100)");
                }
             removeGrid();
             createGrid(input);
             trackMouse();
         })


    function createGrid(input) {
        const container = document.querySelector(".container");
        let size = 800 / input;

            for (let i = 0; i < input * input; i++) {
                const div = document.createElement("div");
                div.classList.add("box");
                div.style.width = size.toString() + "px";
                div.style.height = size.toString() + "px";
                container.appendChild(div);
            }
    }

    function removeGrid()
    {
        const container = document.querySelector(".container");
            while (container.hasChildNodes())
            {
                container.removeChild(container.firstChild);
            }
    }

    function trackMouse() {
        const boxes = document.querySelectorAll(".box");


            boxes.forEach((box) => {
                box.addEventListener("mouseover", (e) => {
                e.target.style.backgroundColor = "red";
            });
        });
    }