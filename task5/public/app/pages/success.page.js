export const successPage = () =>{
    const container=document.createElement("div");

    container.innerHTML=`
         <h2>Success</h2>
         <p>Operation completed successfully</p>
         <a href="#/" data-link>Go to Home</a>
    `;

    container.style.textAlign="center";

    return container;
};

