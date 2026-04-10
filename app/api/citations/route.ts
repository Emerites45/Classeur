import { prisma } from "@/src/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {   
    return NextResponse.json({ok: true});
}

export async function POST(request: NextRequest) { 
const formData = await request.formData();  
 const newcitation = await prisma.citation.create({
     data :{
    text: String(formData.get("citation")),
    author: String(formData.get("author")),
}})
  return NextResponse.json({ok: true, newcitation});

}