export const $ = ( selector, parent=document) =>
    parent.querySelector(selector);

export const $$ = ( selector, parent=document ) =>
    [...parent.querySelectorAll(selector)];

export const create=(tag, className, text)=>{
     const el=document.createElement(tag);

     if(className) el.className=className;
     if(text) el.textContent= text;

     return el;
};

export const clear = (el)=>{
    el.innerHTML= "";
};

export const on =(el,const, handler)=>{
    el.addEventListener(event, handler);
};