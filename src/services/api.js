const baseURL = 'https://localhost:7043/api';

const getToken = () => localStorage.getItem("token");

export const getProducts =async ()=>{
    const res =await fetch(`${baseURL}/Product`,{
        headers:{
            Authorization: `Bearer ${getToken()}`
        }
    });
      // ✅ HANDLE ERROR
  if (!res.ok) {
    throw new Error("Unauthorized or API error");
  }

  return res.json();
};

export const addProducts =async(product) =>{
    const res = await fetch(`${baseURL}/Product`,{
        method:`post`,
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(product)
        
    });
    return res.json();
}