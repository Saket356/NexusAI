import { HumanMessage, SystemMessage } from "@langchain/core/messages"
import { getModel } from "../config/llmModels.js"
import fs from "fs"
import { deductCredits } from "../utils/deductCredits.js"
import dotenv from "dotenv"
import { checkAgentLimit } from "../config/agentLimit.js"
dotenv.config()
export const imageAnalyzer = async (state) => {
    try {
        console.log("[IMAGE ANALYZER] Agent started")
        await checkAgentLimit(state.userId, "image")
         console.log("[IMAGE ANALYZER] Agent limit check passed")
        const llm = await getModel("imageAnalyzer");
        console.log("[IMAGE ANALYZER] LLM loaded")



        const test = await llm.invoke("Reply with only OK");
       
         console.log("[IMAGE ANALYZER] LLM connectivity test completed")

        console.log("[IMAGE ANALYZER] Reading image file")


        const imageBuffer = fs.readFileSync(state.file.path)

        console.log("[IMAGE ANALYZER] Image read successfully:", imageBuffer.length)
        console.log("[IMAGE ANALYZER] MIME type:", state.file.mimetype)
        const base64Image = imageBuffer.toString("base64")
        console.log("[IMAGE ANALYZER] Base64 conversion completed")
        const messages = [
            new SystemMessage(
                `You are CortexAI image analyzer Agent.

Rules:

- Analyze only the uploaded image.
- Answer the user's question accurately.
- If text exists in the image, extract it.
- If charts or tables exist, explain them.
- If something is unclear, say so.
- Use Markdown when helpful.
- Do not hallucinate.
`
            ),
            new HumanMessage(
                {
                    content: [
                        {
                            type: "text",
                            text: state.prompt || "analyze the image"
                        },
                        {
                            type: "image_url",
                            "image_url": {
                                url: `data:${state.file.mimetype};base64,${base64Image}`
                            }
                        }
                    ]
                }
            )
        ]

        console.log("[IMAGE ANALYZER] Messages prepared")
        console.log("[IMAGE ANALYZER] LLM invocation started")

        const response = await llm.invoke(messages, { signal: AbortSignal.timeout(30000) })
        console.log("[IMAGE ANALYZER] LLM invocation completed")
        deductCredits(state.userId, "vision")
        console.log("[IMAGE ANALYZER] Credit deduction initiated")
        console.log("[IMAGE ANALYZER] Agent completed")
        return {
            ...state,
            aiResponse: response.content
        }

    } catch (error) {
    
        console.log(`error reading file -${error}`)
        console.log("[IMAGE ANALYZER] Error:", error.message)
        console.log("[IMAGE ANALYZER] Error status:", error.status)
        console.log("[IMAGE ANALYZER] Error stack:", error.stack)
        if (error.status === 429) {
            return {
                ...state,
                aiResponse: error.data.message
            }
        }
        return {
            ...state,
            aiResponse: "failed to analyze file"
        }
    }
    finally {
            console.log("[IMAGE ANALYZER] Deleting temporary file")
        fs.unlinkSync(state.file.path)
          console.log("[IMAGE ANALYZER] Temporary file deleted")
    }
}