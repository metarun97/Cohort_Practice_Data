import dotenv from 'dotenv';
dotenv.config();
import { ChatGroq } from "@langchain/groq";
import rl from "readline/promises";
import { stdin, stdout } from 'process';


/* Readline jissey baar-2 ek k baad ek question puche ja sake */
const readLine = rl.createInterface({
 input: stdin,
 output: stdout
})

/* User input  */
// const userInput = await readLine.question("Enter your message:");
// console.log(userInput);

/* Close kia taaki vo baar-2 question na pushe or ek question k baad ruk jaye */
// readLine.close();

/* LLM (Groq) use krke response lena */
const llm = new ChatGroq({
 model: "openai/gpt-oss-120b",
 apiKey: process.env.GROQ_API_KEY,
})

// const aiMessage = await llm.invoke("what is javascript?");
// console.log(aiMessage);


while (true) {
 const userInput = await readLine.question("Enter your message:");

 // const response = await llm.invoke(userInput);
 const response = await llm.stream([
  {
   role: "user",
   content: userInput,
  }
 ]);

 for await (const chunk of response){
  process.stdout.write(chunk.content);
 }
}
