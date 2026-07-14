import Anthropic from "@anthropic-ai/sdk"


export interface StructuredBrief {
    prompt : string
    aspectRatio: 'landscape' | 'portrait' | 'square'
    contentClass: 'photo' | 'art'

}
const anthropic = new Anthropic()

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


export async function structureBrief(text:string): Promise<StructuredBrief> {
    const response = await anthropic.messages.create({
        model: 'claude-sonnet-4-6',
        max_tokens: 1024,
        tools: [extract_brief],
        tool_choice: { type: 'tool', name: 'extract_brief' },
        messages: [{
            role: 'user',
            content: [{
                type: 'text',
                text: text
            }]
        }]
    })

    const firstBlock = response.content[0]
    if(firstBlock.type === 'tool_use') {
        return firstBlock.input as StructuredBrief
    }
    throw new Error('Claude did not return a structured brief')
}