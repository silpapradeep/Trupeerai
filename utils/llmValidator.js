const OpenAI = require('openai');

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

async function validateScript(originalScript, modifiedScript, prompt) {

    const response = await client.responses.create({
        model: 'gpt-4.1-mini',

        input: `
You are validating an AI script rewriting feature.

Original script:
${originalScript}

User instruction:
${prompt}

Modified script:
${modifiedScript}

Determine whether the modified script correctly follows the user's instruction.

Return ONLY valid JSON in this format:

{
  "isValid": true,
  "reason": "short explanation"
}

Set isValid to false if the modified script does not follow the instruction.
`
    });

    const result = JSON.parse(response.output_text);

    return result;
}

module.exports = {
    validateScript
};