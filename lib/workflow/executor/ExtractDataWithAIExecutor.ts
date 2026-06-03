import { ExecutionEnvironment } from "@/types/executor";
import { ClickElementTask } from "../task/ClickElement";
import { ExtractDataWithAITask } from "../task/ExtractDataWithAi";
import prisma from "@/lib/prisma";
import { symmetricDecrypt } from "@/lib/encryption";
import OpenAi from "openai";

export async function ExtractDataWithAIExecutor(
  environment: ExecutionEnvironment<typeof ExtractDataWithAITask>
): Promise<boolean> {
  try {
    const credentials = environment.getInput("Credentials");
    if (!credentials) {
      environment.log.error("input->credentials not defined");
    }

    const prompt = environment.getInput("Prompt");
    if (!prompt) {
      environment.log.error("input->prompt not defined");
    }

    const content = environment.getInput("Content");
    if (!content) {
      environment.log.error("input->content not defined");
    }

    // get Credential from DB
    const credential = await prisma.credential.findUnique({
      where: {
        id: credentials,
      },
    });

    if (!credential) {
      environment.log.error("credential not found");
      return false;
    }

    const plainCredentialValue = symmetricDecrypt(credential.value);

    if (!plainCredentialValue) {
      environment.log.error("cannot decrypt credential");
      return false;
    }

    // Without CHATGPT OpenAi

    // const mockExtractedData = {
    //   usernameSelector: "#username",
    //   passwardSelector: "#password",
    //   loginSelector: "body > div > form > input.btn.btn-primary",
    // };
    
    // environment.setOutput("Extracted data", JSON.stringify(mockExtractedData));

    const openai = new OpenAi({
      apiKey: plainCredentialValue,
    });

    const response = await openai.chat.completions.create({
      model: "chatgpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a webscraper helper that extracts data from HTML or text. You will be given a piece of text or HTML content as input and also the prompt with the data you have to extract. the response should always be only the extracted data as a JSON array object, without any additional words explanations. Analyze the input carefully and extract data precisely based on the prompt. If no data is found, return an empty JSON array. Work only with provided content and ensure the output always a valid JSON array without any surrounding text.",
        },
        {
          role: "user",
          content: content
        },
        {
          role: "user",
          content: prompt
        },
      ],
      temperature: 1,
    });
    environment.log.info(`Prompt tokens: ${response.usage?.prompt_tokens}`)
    environment.log.info(`Compeletion tokens: ${response.usage?.completion_tokens}`)
 
    const result = response.choices[0].message?.content
    if (!result) {
      environment.log.error("Empty response from AI");
      return false;
    }
    environment.setOutput("Extracted data",result);



    return true;
  } catch (error: any) {
    environment.log.error(error.message);
    return false;
  }
}
