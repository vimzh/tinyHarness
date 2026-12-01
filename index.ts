import { ToolLoopAgent, isStepCount, tool } from "ai";
import { z } from "zod";
import { openai } from "@ai-sdk/openai";
import process from "node:process";
import { resolve } from "node:path";
import { createReadTool } from "./tools";
 
const cwd = process.argv[2] || process.cwd();
 
const agent = new ToolLoopAgent({
  model: openai("gpt-6-luna"),
  instructions: `You are a coding agent.\nWorking directory: ${cwd}`,
  tools: {
    read: createReadTool(cwd),
  },
  stopWhen: isStepCount(10),
});
 
const prompt = process.argv.slice(3).join(" ");
const { text, steps } = await agent.generate({ prompt });
console.log(text);
console.log(`\n(${steps.length} steps)`);
