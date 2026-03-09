export const applyChainOfThought = (prompt: string): string => {
  return `${prompt}\n\nLet's think through this step by step:`;
};

export const applyRolePrompting = (prompt: string, role: string): string => {
  return `You are an expert ${role}. ${prompt}`;
};

export const applyFewShot = (
  prompt: string,
  examples: Array<{ input: string; output: string }>
): string => {
  const exampleText = examples
    .map((ex, i) => `Example ${i + 1}:\nInput: ${ex.input}\nOutput: ${ex.output}`)
    .join('\n\n');
  return `${exampleText}\n\nNow apply the same pattern:\n${prompt}`;
};

export const applyCreativityModifier = (prompt: string, level: 'low' | 'medium' | 'high'): string => {
  const creativityPrompts = {
    low: 'Provide a logical, straightforward response.',
    medium: 'Balance accuracy with some creative thinking.',
    high: 'Be creative and explore unconventional ideas.',
  };
  return `${prompt}\n\n${creativityPrompts[level]}`;
};

export const applyToneModifier = (prompt: string, tone: string): string => {
  return `${prompt}\n\nRespond in a ${tone} tone.`;
};

export const applyConstraints = (
  prompt: string,
  constraints: { maxLength?: number; format?: string; language?: string }
): string => {
  let constraintText = '';
  if (constraints.maxLength) constraintText += `\nLimit your response to ${constraints.maxLength} words.`;
  if (constraints.format) constraintText += `\nFormat your response as: ${constraints.format}`;
  if (constraints.language) constraintText += `\nRespond in ${constraints.language}`;
  return prompt + constraintText;
};

export const createSystemPrompt = (
  expertise: string,
  constraints: string[],
  outputFormat: string
): string => {
  return `You are an expert in ${expertise}.
  
Constraints:
${constraints.map((c) => `- ${c}`).join('\n')}

Output Format:
${outputFormat}`;
};

export const generateMockResponse = (prompt: string): string => {
  const responses = [
    'This is a comprehensive response based on the provided prompt. The key insights include well-structured thinking and clear communication.',
    'Great question! Based on your prompt, here are the main points to consider: clarity, context, and connection to the core concept.',
    'The response demonstrates strong understanding of prompt engineering principles including specificity, structure, and guidance.',
    'Following your prompt, a well-crafted response would incorporate the main themes, supporting evidence, and actionable insights.',
    'Your prompt guided me to focus on practical applications, clear examples, and measurable outcomes in my response.',
  ];
  return responses[Math.floor(Math.random() * responses.length)];
};

export const scorePromptQuality = (prompt: string): { score: number; feedback: string[] } => {
  const feedback: string[] = [];
  let score = 50;

  if (prompt.length > 50) {
    score += 10;
    feedback.push('✓ Good length for context setting');
  }

  if (prompt.includes('?')) {
    score += 15;
    feedback.push('✓ Clear question structure');
  }

  if (
    prompt.toLowerCase().includes('example') ||
    prompt.toLowerCase().includes('for instance')
  ) {
    score += 15;
    feedback.push('✓ Uses examples for clarity');
  }

  if (
    prompt.toLowerCase().includes('explain') ||
    prompt.toLowerCase().includes('analyze') ||
    prompt.toLowerCase().includes('describe')
  ) {
    score += 10;
    feedback.push('✓ Clear action verbs');
  }

  if (prompt.split('\n').length > 2) {
    score += 10;
    feedback.push('✓ Well-structured with line breaks');
  }

  return { score: Math.min(score, 100), feedback };
};