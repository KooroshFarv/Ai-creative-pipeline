// import { NextResponse } from "next/server";
// import { startJob, jobStatus } from "@/lib/firefly";




// export async function GET(request:Request) {
//     const {searchParams} = new URL(request.url)
//     const jobId = searchParams.get('jobId')

//     if(!jobId) {
//         const newJobId = startJob('a pair of leather boots on a mossy trail')
//         return NextResponse.json({jobId : newJobId})  
//     }

//     const status = jobStatus(jobId)
//     return NextResponse.json(status)
// }