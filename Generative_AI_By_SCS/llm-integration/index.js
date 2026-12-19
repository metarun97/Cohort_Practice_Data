import dotenv from 'dotenv';
dotenv.config();
import { ChatGroq } from "@langchain/groq";


const llm = new ChatGroq({
 model: "openai/gpt-oss-120b",
 apiKey: process.env.GROQ_API_KEY,
})

const aiMessage = await llm.invoke("what is javascript?");
console.log(aiMessage);
