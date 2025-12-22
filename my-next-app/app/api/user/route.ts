import { NextRequest, NextResponse } from "next/server";

export async function GET(){
  return NextResponse.json({userList:[]})
}


export async function POST(request:Request) {
    const body =  request.json();
    return NextResponse.json({ message: 'User created', body });
    
}