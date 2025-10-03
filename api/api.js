export const API_URL='https://68ded056898434f41356193f.mockapi.io/uquvchuilar/user' 

export async function getUsers(){
const res=await fetch(API_URL)
return await res.json()
}    

export async function createUser(user){
  const res=await fetch(API_URL,{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(user)
  })
    return await res.json()
}
export async function updateUser(id,user){
    const res=await fetch(`${API_URL}/${id}`,{
        method:'PUT',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(user)
    })
    return await res.json()
}
export async function deleteUser(id){
    const res=await fetch(`${API_URL}/${id}`,{method:'DELETE'})
    return await res.json()
}