import OpenAI from "openai";
const client = new OpenAI();

const response = await client.responses.create({
    model: "gpt-5.1",
    input: "Hola si estas leyendo confirma que si"
});

console.log(response.output_text);