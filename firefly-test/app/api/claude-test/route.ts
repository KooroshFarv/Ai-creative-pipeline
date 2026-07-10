import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";


const anthropic = new Anthropic()


const extract_info = {
    name : 'extract_name',
    description : 'extract_info',
    input_schema : {
        type : 'object',
        properties: {
            name : { type : 'string', description : 'persons name'},
            age: {type: 'number', description: 'persons age'}
        },
        require : ['name', 'age']
        }

} as const

const extract_brief = {
    name: 'extract_brief',
    description: 'extract_info',
    input_schema: {
        type: 'object',
        properties: {
            prompt: {
                type: 'string',
                description: 'A clear, vivid, self contained image generation prompt rewritten from the user\'s request'
            },
            aspectRatio : {
              type: 'string',
              enum: ['landscape', 'portrait', 'square'],
              description: 'Best-fit aspect ratio for the described scene'
            },
            contentClass: {
                type: 'string',
                enum: ['photo', 'art'],
                description: 'Whether the result should look like a photo or illustrated art'
    
            }
        }
    }
} as const

export async function GET(){
    const response = await anthropic.messages.create({
        model : 'claude-sonnet-4-6',
        max_tokens : 1024,
        tools : [extract_brief],
        tool_choice: {type: 'tool', name: 'extract_brief'},
        messages : [{
            role : 'user',
            content: [{
                type: 'text',
                text: 'a pair of leather boots on a mossy trail, warm light'
            }]
        }]
    }) 

    console.log(JSON.stringify(response, null,2 ))
    return NextResponse.json(response.content[0].input)

}
