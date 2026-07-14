// import { NextResponse } from "next/server"
// import { structureBrief } from "@/lib/anthropic"
// import { startJob } from "@/lib/firefly"

// export async function POST(request: Request) {
//     const { brief } = await request.json()

//     const structured = await structureBrief(brief)
//     const jobId = startJob(structured.prompt)
    
//     return NextResponse.json({jobId, structured})
// }