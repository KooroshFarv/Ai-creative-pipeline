import { NextRequest, NextResponse } from "next/server";
import { structureBrief } from "@/lib/anthropic";

export async function POST(request: NextRequest) {
    try {
        const { brief } = await request.json();

        if (!brief || typeof brief !== 'string' || brief.trim().length < 3) {
            return NextResponse.json(
                { error: 'Describe what you want to generate.' },
                { status: 400 }
            );
        }

        const structured = await structureBrief(brief);
        return NextResponse.json({ structured });
    } catch (err) {
        console.error(err);
        const message = err instanceof Error ? err.message : 'Unknown error';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}