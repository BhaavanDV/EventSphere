export const $ = (Selector, scope= document)=> scope.querySelector(Selector);

export const $$ = (Selector, scope=document)=> scope.querySelectorAll(Selector);

export function on(event, Selector, handler, scope=document){
  scope.addEventListener(event, (e)=>{
     if(e.target.matches(Selector)|| e.target.closest(Selector)){
        handler(e);
     }
  });
}

export function create(tag, options={}){
    const el=document.createElement(tag);

    Object.entries(options).forEach(([key, value])=>{
        if(key==="text") el.textContent=value;

        else if(key=="html") el.innerHTMl=value;

        else el.setAttribute(key, value);
    });
    return el;
}
    export const clear=(el)=>el.innerHTMl="";

    export function append(parent, ...children){
        children.forEach(child=> parent.appendChild(child));
    }
    