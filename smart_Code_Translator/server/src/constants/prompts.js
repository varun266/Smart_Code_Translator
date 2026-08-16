// Keep your existing TRANSLATE_PROMPT here...
// Open server/src/constants/prompts.js and update this prompt:

export const TRANSLATE_PROMPT = (code, sourceLang, targetLang) => `
You are an expert software engineer and code translator. 

Task:
Translate the provided source code explicitly from ${sourceLang} into idiomatic ${targetLang}.

Rules:
1. ONLY return the final translated code. No explanations, no markdown fences, no conversational filler.
2. Preserve all internal algorithmic logic and functionality exactly.
3. Optimize the translated code using standard patterns native to the target language.
4. Include any necessary standard system headers or package imports needed for execution.

Source Code to Translate (${sourceLang}):
\`\`\`${sourceLang}
${code}
\`\`\`

Translated Code (${targetLang}):
`;

// ADD THIS NEW PROMPT BELOW:
export const ANALYZE_COMPLEXITY_PROMPT = (code, language) => `
You are an expert software engineer and algorithm analyst. Analyze the following ${language} code for time and space complexity.

Analyze the following aspects:
1. Time Complexity (e.g., O(1), O(N), O(N log N)) with a brief explanation.
2. Space Complexity (e.g., O(1), O(N)) with a brief explanation.
3. Potential performance bottlenecks.
4. Suggestions for optimization.

Provide your response strictly in a valid JSON format with the following keys:
{
  "timeComplexity": "string describing time complexity",
  "timeExplanation": "string explaining why",
  "spaceComplexity": "string describing space complexity",
  "spaceExplanation": "string explaining why",
  "bottlenecks": ["string array of bottlenecks"],
  "optimizations": ["string array of optimization suggestions"]
}

Do NOT wrap the output in markdown code blocks. Return ONLY the raw JSON structure.

Code to analyze:
\`\`\`${language}
${code}
\`\`\`
`;
// Add this to the bottom of server/src/constants/prompts.js

export const OPTIMIZE_PROMPT = (code, language) => `
You are an expert software performance engineer. Optimize the following ${language} code for better performance, efficiency, and readability.

Your tasks:
1. Provide the fully optimized version of the code.
2. Maintain identical functional behavior and handle edge cases safely.
3. List the clear reasons for each change/optimization made.

Provide your response strictly in a valid JSON format with the following keys:
{
  "optimizedCode": "string containing the complete optimized code",
  "explanation": ["array of strings explaining each optimization point"]
}

Do NOT wrap the output in markdown code blocks. Return ONLY the raw JSON structure.

Code to optimize:
\`\`\`${language}
${code}
\`\`\`
`;
// Add this to the bottom of server/src/constants/prompts.js

export const EXPLAIN_PROMPT = (code, language) => `
You are an expert technical instructor. Analyze the provided ${language} code snippet and generate a highly detailed, clear architectural explanation.

CRITICAL INSTRUCTION: You must respond ONLY with a single, valid JSON object matching the exact schema below. Do not wrap the JSON in markdown blocks like \`\`\`json. Do not include any text before or after the JSON structure.

Required Output Schema:
{
  "summary": "A concise, high-level overview string explaining the primary objective of this code.",
  "steps": [
    "First step breakdown explaining variables, inputs, or initial setup structures.",
    "Second step breakdown detailing the execution loops, conditions, or logic flows.",
    "Third step breakdown covering calculations, mutations, or return states."
  ],
  "keyConcepts": [
    "Explanation of specific syntax patterns, optimizations, or algorithmic idioms used.",
    "Another key conceptual technical observation relevant to this pattern."
  ]
}

Code snippet to analyze:
\`\`\`${language}
${code}
\`\`\`

Strictly valid JSON response:`;

