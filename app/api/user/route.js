import { connectDB } from "@/app/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    await connectDB()
    const users = [
        { name: "Ishaque", email: "ishaque9812@gmail.com" },
    ]
    return NextResponse.json({users})
}

export async function POST(requset) {
    
}