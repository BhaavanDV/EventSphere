const rules ={
      name:[
       {
        validate:(value)=>value.trim()!=="",
        message:"name is required"
       },
       {
        validate:(value)=>value.length>=3,
        message:"Nmae must be at least 3 charcters"
       }
      ],

      email: [
        {
            validate: (value) => value.trim() !== "",
            message: "Email is required"
        },
        {
            validate: (value) => /\S+@\S+\.\S+/.test(value),
            message: "Invalid email format"
        }
    ],

    password: [
        {
            validate: (value) => value.length >= 6,
            message: "Password must be at least 6 characters"
        }
    ]

};

let form, inputs;
export function attachValidation(){
    
form=document.querySelector("form");
inputs=document.querySelectorAll("input");

    if(!form) return;

    inputs.forEach(input =>{
        input.addEventListener("input", ()=> validateField(input));
    });

    form.addEventListener("submit", handleSubmit);
}

function validateField(input){
    const fieldRules=rules[input.name];
    if(!fieldRules) return true;

    for(let rule of fieldRules){
        if(!rule.validate(input.value)){
            showError(input, rule.message);
            return false;
        }
    }

    cleanError(input);
    return true;
}

function validateForm(){
   let isValid =true;

   inputs.forEach(input=>{
    const valid=validateField(input);
    if(!valid) isValid=false;
   });

   return isValid;
}

function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) return;

    window.history.pushState({}, "", "/success");
    window.dispatchEvent(new PopStateEvent("popstate"));
}

function showError(input, message) {
    let errorEl = input.nextElementSibling;

    if (!errorEl || !errorEl.classList.contains("error")) {
        errorEl = document.createElement("small");
        errorEl.className = "error";
        input.parentNode.appendChild(errorEl);
    }
    errorEl.textContent = message;
    input.classList.add("invalid");
}

function clearError(input) {
    const errorEl = input.nextElementSibling;

    if (errorEl && errorEl.classList.contains("error")) {
        errorEl.remove();
    }

    input.classList.remove("invalid");
}
