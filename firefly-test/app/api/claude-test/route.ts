import { NextResponse } from "next/server";
import { structureBrief } from "@/lib/anthropic";




// const extract_info = {
//     name : 'extract_name',
//     description : 'extract_info',
//     input_schema : {
//         type : 'object',
//         properties: {
//             name : { type : 'string', description : 'persons name'},
//             age: {type: 'number', description: 'persons age'}
//         },
//         require : ['name', 'age']
//         }

// } as const



// export async function GET(){
//     const response = await anthropic.messages.create({
//         model : 'claude-sonnet-4-6',
//         max_tokens : 1024,
//         tools : [extract_brief],
//         tool_choice: {type: 'tool', name: 'extract_brief'},
//         messages : [{
//             role : 'user',
//             content: [{
//                 type: 'text',
//                 text: 'a pair of leather boots on a mossy trail, warm light'
//             }]
//         }]
//     }) 

//     console.log(JSON.stringify(response, null,2 ))
//     return NextResponse.json(response.content[0].input)

// }


export async function GET(){
    const result = await structureBrief('a big house in the jungle')
    return NextResponse.json(result)
}