// import { NextResponse } from "next/server";
// import { jobStatus } from "@/lib/firefly";


// export async function GET(request:Request) {
//     const {searchParams} = new URL(request.url)
//     const jobId = searchParams.get('jobId')

//     if(!jobId) {
//         return NextResponse.json({error: 'jobId is required'}, {status: 400})

//     }

//     const status = jobStatus(jobId)
//     return NextResponse.json(status)
// }
