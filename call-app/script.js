//ALL VARIBLES AND DOM SELECTION
 const tasks=[];

let addNote = document.querySelector("#add-note");
let formContainer = document.querySelector(".form-container");
let closeForm = document.querySelector(".closeForm");
const form = document.querySelector("form");
const imgUrlInput = form.querySelector("input[placeholder='https://example.com/photo.jpg']");
const fullNameinput = form.querySelector("input[placeholder='Enter full name']");
const homeTownInput = form.querySelector("input[placeholder='Enter home town']");
const purposeInput = form.querySelector("input[placeholder='e.g., Quick appointment note']");
const categoryRadios = form.querySelectorAll("input[name='category']");
const submitBtn = form.querySelector(".submit-btn");
const stack = document.querySelector(".stack");
const upBtn = document.querySelector("#upBtn");
const downBtn = document.querySelector("#downBtn");



//MAIN CODE

addNote.addEventListener("click",function(){
    formContainer.style.display="initial";
})

closeForm.addEventListener("click", function(){
    formContainer.style.display = "none";
})

function saveToLocalStorage(obj){
    if(localStorage.getItem("tasks")===null){
        let oldtasks=[];
        oldtasks.push(obj);
        localStorage.setItem("tasks",JSON.stringify(oldtasks));
    }
    else{
        let oldtasks = localStorage.getItem("tasks");
        oldtasks = JSON.parse(oldtasks);
        oldtasks.push(obj);
        localStorage.setItem("tasks",JSON.stringify(oldtasks));
    }
}

form.addEventListener("submit",function(evt){
    evt.preventDefault();
    const imgUrl = imgUrlInput.value.trim();
    const fullName = fullNameinput.value.trim();
    const homeTown = homeTownInput.value.trim();
    const purpose= purposeInput.value.trim();
    let selected =false;
    categoryRadios.forEach(function(cat){
        if(cat.checked){
            selected = cat.value;
        }
    })
    if(imgUrl === ""){
        alert("Please enter an image Url");
        return;
        
    }
    if(fullName === ""){
        alert("Please enter full name");
        return;
    }
    if(homeTown === ""){
        alert("Please enter your hometown");
        return;
    }
    if(purpose === ""){
        alert("Please enter your purpose");
        return;
    }
    if(!selected){
        alert("Please select a category");
        return; 
    }
    saveToLocalStorage({
        imgUrl,
        fullName,
        homeTown,
        purpose,
        selected
    });
    form.reset();
    formContainer.style.display = "none";
});

function displayCards(){
    stack.innerHTML="";
    let alltasks = JSON.parse(localStorage.getItem("tasks"));
    alltasks.forEach(function(task){
        const card = document.createElement("div");
        card.classList.add("card");
        
        const avatar = document.createElement("img");
        avatar.src = task.imgUrl;
        avatar.alt ="profile";
        avatar.classList.add("avatar");
        card.appendChild(avatar);

        const name = document.createElement("h2");
        name.textContent= task.fullName;
        card.appendChild(name);

        const homeTowninfo = document.createElement("div")
        homeTowninfo.classList.add("info");

        const hometownlabel = document.createElement("span");
        hometownlabel.textContent = "Home Town";
        const hometowncity = document.createElement("span");
        hometowncity.textContent = task.homeTown;

        homeTowninfo.appendChild(hometownlabel);
        homeTowninfo.appendChild(hometowncity);
        card.appendChild(homeTowninfo);

        const purposeinfo = document.createElement("div")
        purposeinfo.classList.add("info");

        const purposelabel = document.createElement("span");
        purposelabel.textContent = "Purpose";
        const purposedata = document.createElement("span");
        purposedata.textContent = task.purpose;
        purposeinfo.appendChild(purposelabel);
        purposeinfo.appendChild(purposedata);
        card.appendChild(purposeinfo);
     

        const buttonsDiv = document.createElement("div");
        buttonsDiv.classList.add("buttons");

        const callbtn = document.createElement("button");
        callbtn.classList.add("call");
        callbtn.innerHTML = `<i class= ri-phone-line></i> Call`;

        const msgBtn = document.createElement("button");
        msgBtn.classList.add("msg");
        msgBtn.textContent="Message";
        buttonsDiv.appendChild(callbtn);
        buttonsDiv.appendChild(msgBtn);

        card.appendChild(buttonsDiv);

        document.querySelector(".stack").appendChild(card)
    });
}
displayCards();

function updateStack(){
    const cards = document.querySelectorAll(".stack .card");

    cards.forEach((card, index) => {
        if(index < 3) {
            card.style.zIndex = 3 - index;
            card.style.transform = `translateY(${index * 10}px) scale(${1 - index * 0.02})`;
            card.style.opacity = `${1 - index * 0.02}`;
        } else {
            // Optional: hide cards beyond top 3
            card.style.zIndex = 0;
            card.style.opacity = 0;
            card.style.transform = "scale(0.95)";
        }
    });
}

upBtn.addEventListener("click",function(){
    let lastChild = stack.lastElementChild;
    if(lastChild){
        stack.insertBefore(lastChild,stack.firstElementChild);
        //update
        updateStack()
    }
});

downBtn.addEventListener("click",function(){
    let firstChild = stack.firstElementChild;
    if(firstChild){
        stack.append(firstChild);
        //update 
        updateStack()
    }
});