function showname(){
    let name = document.getElementById("userinput").value;

    document.getElementById("username").innerText = name;
}

const boxes = document.querySelectorAll('.box');

const colors = ['red','yellow','blue','black'];

boxes.forEach((box, index) => {
    let changed = false;
    box.addEventListener("click", () => {
       if(!changed){
        box.style.backgroundColor = colors[index];
        box.style.color = 'white'
        changed = true
       }
       else{
        box.style.backgroundColor = "";
        box.style.color = ''
        changed = false;
       }
    });
});

// const background = document.querySelector("box");

// const box = document.getElementById("box-1");
// box.addEventListener('click', () =>{
//     // const background1 = document.getElementById("box-1");
//     box.style.backgroundColor = 'red';
// })

// const box2 = document.getElementById("box-2");
// box2.addEventListener('click', () =>{
//     // const background2 = document.getElementById("box-2");
//     box2.style.backgroundColor = 'yellow';
// })

// const box3 = document.getElementById("box-3");
// box3.addEventListener('click', () =>{
//     // const background3 = document.getElementById("box-3");
//     box3.style.backgroundColor = 'blue';
// })

// const box4 = document.getElementById("box-4");
// box4.addEventListener('click', () =>{
//     // const backgroun4 = document.getElementById("box-4");
//     box4.style.backgroundColor = 'green';
// })


