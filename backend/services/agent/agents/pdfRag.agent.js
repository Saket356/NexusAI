import fs from "fs"
import { PDFParse } from "pdf-parse"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters"
import { HumanMessage, SystemMessage } from "@langchain/core/messages"
import { getModel } from "../config/llmModels.js"
import { vectorStore } from "../config/vectorDb.js"
import { deductCredits } from "../utils/deductCredits.js"
import { checkAgentLimit } from "../config/agentLimit.js"

export const pdfRag = async (state) => {
    try {
        console.log("[PDF RAG] Agent started")
        await checkAgentLimit(state.userId, "pdf")
        console.log("[PDF RAG] Agent limit check passed")

        if (!state.file?.path) {
            console.log("[PDF RAG] No file attached")
            return {
                ...state,
                aiResponse: "Please attach a PDF first."
            }
        }
         console.log("[PDF RAG] File received")
        const buffer = fs.readFileSync(state.file.path)
        const pdf = new PDFParse({
            data: buffer
        })
         console.log("[PDF RAG] PDF parsing completed")

        const result = await pdf.getText()
        const text = result.text

         console.log("[PDF RAG] PDF parsing completed")

        if (!text || !text.trim()) {
              console.log("[PDF RAG] No readable text found")
            return {
                ...state,
                aiResponse: "I couldn't read any text from this PDF. It may be a scanned image. Try uploading it as an image instead."
            }
        }

        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 200
        })

        const docs = await splitter.createDocuments([text])
        console.log("[PDF RAG] Text splitting completed:", docs.length)
        const collectionName = `pdf-${Date.now()}`
         console.log("[PDF RAG] Vector store creation started")
        const store = await vectorStore(docs, collectionName)
        console.log("[PDF RAG] Vector store created")
        console.log("[PDF RAG] Similarity search started")

        const results = await store.similaritySearch(state.prompt, 4)
        const context = results.map((r) => r.pageContent).join("\n\n")
        console.log("[PDF RAG] Similarity search completed")

        const llm = await getModel("pdf")

        const messages = [
            new SystemMessage(`You are CortexAI PDF Assistant.

Rules:

- Answer ONLY from the uploaded PDF.

- Never make up information.

- If the answer is not present in the PDF, reply:

"I couldn't find this information in the uploaded PDF."

- Use Markdown formatting.
`),
            new HumanMessage(`
Context:${context}

Question:${state.prompt}
`)
        ]
        console.log("[PDF RAG] LLM invocation started")

        const response = await llm.invoke(messages)

        console.log("[PDF RAG] LLM invocation completed")

        const aiText = typeof response.content === "string"
            ? response.content
            : response.content.map((p) => p.text || "").join("")

        await deductCredits(state.userId, "pdf")
        console.log("[PDF RAG] Credits deducted")
        console.log("[PDF RAG] Agent completed")

        return {
            ...state,
            aiResponse: aiText
        }

    } catch (error) {
        console.log("[PDF RAG] Error:", error.message)
        console.log("[PDF RAG] Error stack:", error.stack)
        if (error.status === 429) {
            return {
                ...state,
                aiResponse: error.data.message
            }
        }
        return {
            ...state,
            aiResponse: "Failed to Analyze pdf"
        }
    } finally {
        if (state.file?.path && fs.existsSync(state.file.path)) {
            fs.unlinkSync(state.file.path)
             console.log("[PDF RAG] Temporary file deleted")
        }
    }
}