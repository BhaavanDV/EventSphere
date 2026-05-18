const BASE_URL = "http://localhost:3000/api";

const TIMEOUT=5000;

async function request(endpoint, options={}){
    const controller= new AbortController();

    const timeoutId=setTimeout(()=>controller.abort(), TIMEOUT);
 try {
        const res = await fetch(`${BASE_URL}${endpoint}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...(options.headers || {})
            },
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if(!res.ok){
            const errorData= await safeParse(res);
            throw{
               status: res.status,
               message:errorData?.message||"something went wrong"
               
            };
        }
    }catch(err){
           if(err.name==="Aborterror"){
               throw { message: "Request timeout"};
           }
           throw err;
    }
}

async function safeParse(res) {
    try{
        return await res.json();
    }catch{
        return null;
    }
}


