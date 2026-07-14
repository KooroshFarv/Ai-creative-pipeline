import { NextResponse } from "next/server";
import { structureBrief } from "@/lib/anthropic";






export async function GET(){
    const result = await structureBrief('a big house in the jungle')
    return NextResponse.json(result)
}