export const debounce = (fn ,delay=300)=>{
    let timer;

    return(..args)=>{
        clearTimeout(timer);
        timer=setTimeout(()=>fn(...args), delay);

        };
};

export const formatDate =(date)=>
    new Date(date).toLocaleDateString();

export const sleep =(ms)=>
    new Promise(res=>setTimeout(res,ms));

