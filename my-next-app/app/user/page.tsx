interface User {
id:number;
name:string
}
export default async function User () {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const users =await  res.json();
    console.log(users);
    
    return <div>
        User component
        {users.map((user:User)=>{
            return<div key={user.id}>Username :{user.name}</div>

        })}
    </div>
}