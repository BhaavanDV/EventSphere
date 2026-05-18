Document.addEventListener("DOMContentLoaded", ()=>{
    console.log("JS Loaded suucessfuL");

    const form=document.querySelector("form");

    if(form){
        document.addEventListener("submit",()=>{
            console.log("Submmited");
        });
    }
});