import dotenv from "dotenv";
dotenv.config();
import { ChatGroq } from "@langchain/groq";
import rl from "readline/promises";
import { stdin, stdout } from "process";


const readline = rl.createInterface({
 input: stdin,
 output: stdout,
})


const llm = new ChatGroq({
 model: "openai/gpt-oss-120b",
 apiKey: process.env.GROQ_API_KEY,
})


// const userInput = await llm.invoke("Capital of india");

// console.log(userInput);


while (true) {

 const userInput = await readline.question("what is your name")

 const res = await llm.stream([
  {
   role: "user",
   content: userInput,
  }
 ]);


 for await (const chunk of res) {
  // console.log(chunk);
  // console.log(chunk.content);
  process.stdout.write(chunk.content);
 }
 process.stdout.write("\n");
}



