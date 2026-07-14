import { NextRequest, NextResponse } from "next/server";
import { generateImage } from "@/lib/openai";
import type { StructuredBrief } from "@/lib/anthropic";

export async function POST(request: NextRequest) {
    try {
        const structured: StructuredBrief = await request.json();

        if (!structured?.prompt) {
            return NextResponse.json(
                { error: 'Missing structured brief.' },
                { status: 400 }
            );
        }

        const imageUrl = await generateImage(structured);
        return NextResponse.json({ imageUrl });
    } catch (err) {
        console.error(err);
        const message = err instanceof Error ? err.message : 'Unknown error';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}