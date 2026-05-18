import { apiClient } from "../api/api.client.js";
import { loader } from "../components/loader.js";
import { modal } from "../components/modal.js";

export const formPage = ()=>{
    const container= document.createElement("div");
     
    container.innerHTML=`
        <form id="userForm">
            <input name="name" placeholder="name" />
            <input name="email" placeholder="email" />
          <button type="submit> Submit</button>
          </form>
    `;

     const form = container.querySelector("#userForm");

     form.onsubmit = async (e)=>{
        e.preventDefault();

        const data=Object.fromEntries(new FormData(form));

         try{
            loader.show();

            await apiClient({
                url:"/users",
                method:"POST",
                data
            });

            alert.success("User created successfully");
            form.reset();
         }catch(err){
            alert.error(err.message);
         }finally{
            loader.hide();
         }
     }
    return container;
}