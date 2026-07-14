

// interface JobRecord {
//     startedAt: number
//     prompt: string

// }

// const jobs = new Map<string, JobRecord>()
// const fakeProcessTime = 3000

// export function startJob(prompt: string): string {
//     const jobId = crypto.randomUUID()
//     jobs.set(jobId, {startedAt: Date.now(), prompt})
//     return jobId 
// }


// export function jobStatus(jobId: string) :| {status: 'not found'} | {status: 'proccesing'} | {status: 'succeeded'; imageUrl: string}{
//     const job = jobs.get(jobId) 
//     if (!job){
//         return {status: 'not found'}
//     }
//     const elapsed = Date.now() - job.startedAt;

//     if(elapsed < fakeProcessTime) {
//         return {status: 'proccesing'}
//     }

//     const seed = encodeURIComponent(job.prompt).slice(0, 20)

//     return {
//         status: 'succeeded',
//         imageUrl: `https://picsum.photos/seed/${seed}/800/600`

//     }

// }