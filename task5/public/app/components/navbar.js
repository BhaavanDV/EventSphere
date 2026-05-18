export const navbar =()=>{
    const nav = document.createElement("nav");

    nav.innerHTML=`
       <a href="#/" data-link>Home</a>
       <a href="#/form" data-link>Form</a>
       <a href="#/user" data-link>User</a>
    `;

    nav.style.cssText=`
         display: flex;
        gap: 15px;
        padding: 10px;
        background: #111;
    `;

   nav.querySelectorAll("[data-link]").forEach(link =>{
       link.style.color='#fff';
       link.style.textDecoration = "none";
   });
   
   return nav;

}