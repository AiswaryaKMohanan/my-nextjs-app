import { notFound } from "next/navigation";

async function fetchUser(id:string){
    
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    const user = await response.json();
    console.log(user,'user');
    
    if(!user ||  Object.keys(user).length === 0){
        return null;
    }
    else{
    return user;

    }
}

export default async function userPage({ params }: { params:Promise<{ id: string }> }) {
     const { id } = await params;
         console.log(id);

    // const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    // const user = await response.json();
    // console.log(user,'user');
    const user = await fetchUser(id);
    
    if(!user){
        notFound();
    }

    return <div>User ID: {user.id}
    user name :{user.name}
    </div>;
}