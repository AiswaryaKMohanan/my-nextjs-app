// import { prisma } from "@/app/lib/prisma";
// import { NextResponse } from "next/server";
// import bcrypt from 'bcryptjs';

import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

// export  async function POST(req:Request){
//     try{
//  const {email,password} =  await req.json();

//     const user = await prisma.user.findUnique({
//         where:{
//             email:email
//         }
//     })

//     if(!user){
//        return  NextResponse.json({message:'User doesnt exist'},
//             {status:401}
//         )
//     }
//      console.log(user,'user');
     
//     const isValid = await bcrypt.compare(password, user.password);
//     console.log(isValid,'isvalid');
    
//    if (!isValid) {
//   return NextResponse.json(
//     { message: 'Invalid password' },
//     { status: 401 }
//   );
// }
// if(isValid){
//     return NextResponse.json(
//   { message: 'Login successful' },
//   { status: 200 }
// );
// }




//     }
//     catch(error){


//      console.error('LOGIN ERROR', error);
//     return NextResponse.json(
//       { message: 'Internal server error happening' },
//       { status: 500 }
//     );
//     }

   


// }

// app/api/login/route.ts
export async function POST(req: Request) {
  const { email, password } = await req.json();

  // Mock login
  const isUser= email == 'user@example.com' && password == 'password123'
  // if (isUser) {
  //   return new Response(
  //     JSON.stringify({
  //       id: "1",
  //       name: "Test User",
  //       email,
  //       role: "user",
  //       accessToken: "mock-jwt-token",
  //     }),
  //     { status: 200, headers: { "Content-Type": "application/json" } }
  //   );
  // }
  if(!isUser){
return new Response(
    JSON.stringify({ error: "Invalid credentials" }),
    { status: 401, headers: { "Content-Type": "application/json" } }
  );  }


  //jwt payload 
  const payload = {
    id: "1",
    email,
    role: "user",
  };

  console.log(process.env.JWT_SECRET)
  //sign jwt
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in the environment variables");
  }

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: '2d',
  });

  //Set HTTP-only cookie
    const response = NextResponse.json({ success: true });
    response.cookies.set("token",token,{
      httpOnly:true,
      secure:process.env.NODE_ENV == 'production',
      sameSite: "strict",
      path:"/",
      maxAge:60 * 60 * 24 * 7 // 7 days

    });
    return response
  
}
