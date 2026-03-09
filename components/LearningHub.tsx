import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface LessonItem {
  title: string;
  description: string;
  example: string;
  tips: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

const lessons: LessonItem[] = [
  {
    title: 'Chain of Thought (CoT)',
    description:
      'Ask the AI to reason through problems step-by-step. This dramatically improves accuracy for complex tasks.',
    example:
      'Instead: "Is 15 * 3 + 21 - 8 more or less than 40?"\nBetter: "Let me calculate 15 * 3 + 21 - 8 step by step before answering."',
    tips: [
      'Explicitly ask: "Think through this step by step"',
      'Works best for math, logic, and reasoning tasks',
      'Can increase response quality by 30-50%',
    ],
    difficulty: 'Beginner',
  },
  {
    title: 'Role-Based Prompting',
    description:
      'Assign a specific role or expertise to the AI. This focuses responses and improves relevance.',
    example:
      'Instead: "How should I structure my code?"\nBetter: "You are a senior software architect with 20 years of experience. How should I structure my code?"',
    tips: [
      'Be specific about the expertise level and domain',
      'Example roles: expert, scientist, teacher, critic',
      'Helps establish context and improves output quality',
    ],
    difficulty: 'Beginner',
  },
  {
    title: 'Few-Shot Prompting',
    description:
      'Provide examples of desired input-output pairs. The AI learns from patterns in your examples.',
    example: `Example 1: Input: "happy" → Output: "Positive"\nExample 2: Input: "sad" → Output: "Negative"\nNow classify: "excited" → Output: ?`,
    tips: [
      '2-3 examples are usually sufficient',
      'Examples should be representative of your use case',
      'Dramatically improves consistency',
    ],
    difficulty: 'Beginner',
  },
  {
    title: 'Constraint-Based Prompting',
    description:
      'Add specific constraints to shape the output format, length, or style.',
    example:
      'Constraint: "Limit your response to exactly 3 sentences"\nConstraint: "Use only words with 5 letters or fewer"\nConstraint: "Format as a bulleted list"',
    tips: [
      'Constraints can be about length, format, tone, or language',
      'Be specific: "exactly 3" vs "about 3"',
      'Helps ensure output meets your requirements',
    ],
    difficulty: 'Beginner',
  },
  {
    title: 'Tone Modification',
    description:
      'Guide the personality and style of responses through your prompt.',
    example:
      'Formal: "Provide the response in a professional, business tone."\nFriendly: "Respond in a warm, conversational tone."\nCreative: "Use a playful, imaginative tone."',
    tips: [
      'Common tones: professional, casual, friendly, formal, humorous',
      'Combine with other techniques for best results',
      'Very effective for customer-facing content',
    ],
    difficulty: 'Beginner',
  },
  {
    title: 'Prompt Injection Prevention',
    description:
      'Protect your prompts from being overridden by user input. Use clear delimiters and instructions.',
    example: `System Instructions: [Always be helpful and harmless]\n---USER INPUT START---\n{user_input}\n---USER INPUT END---\nRespond to the above user input while following system instructions.`,
    tips: [
      'Use clear delimiters between system and user content',
      'Explicitly state that system instructions take priority',
      'Important when accepting user input',
    ],
    difficulty: 'Intermediate',
  },
  {
    title: 'Zero-Shot vs Few-Shot',
    description:
      'Choose between no examples (zero-shot) or with examples (few-shot). Few-shot generally performs better.',
    example:
      'Zero-shot: "Translate this to French: hello"\nFew-shot: "hello → bonjour\ngoodbye → au revoir\nTranslate: hello"',
    tips: [
      'Few-shot improves quality but costs more tokens',
      'Zero-shot is faster and simpler for basic tasks',
      'Start with zero-shot, add examples if needed',
    ],
    difficulty: 'Intermediate',
  },
  {
    title: 'Prompt Chaining',
    description:
      'Break complex tasks into smaller, sequential prompts. Output of one becomes input for the next.',
    example:
      'Step 1: Summarize this document\nStep 2: Extract key points from the summary\nStep 3: Generate action items from the key points',
    tips: [
      'More reliable than single complex prompt',
      'Each step can be optimized independently',
      'Great for multi-step workflows',
    ],
    difficulty: 'Advanced',
  },
];

export default function LearningHub() {
  const [expandedId, setExpandedId] = useState<number | null>(0);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const difficultyColor = {
    Beginner: 'bg-green-50 text-green-700 border-green-200',
    Intermediate: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    Advanced: 'bg-purple-50 text-purple-700 border-purple-200',
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Prompt Engineering Mastery</h2>
        <p className="text-gray-600 text-sm mt-1">
          Learn proven techniques to write better prompts and get higher quality AI responses
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-green-600">5</p>
          <p className="text-sm text-green-700">Beginner</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-yellow-600">2</p>
          <p className="text-sm text-yellow-700">Intermediate</p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-purple-600">1</p>
          <p className="text-sm text-purple-700">Advanced</p>
        </div>
      </div>

      <div className="space-y-3">
        {lessons.map((lesson, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg overflow-hidden transition-all"
          >
            <button
              onClick={() => toggleExpand(index)}
              className="w-full px-6 py-4 text-left flex justify-between items-start hover:bg-gray-50 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold text-gray-900">{lesson.title}</h3>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded border ${
                      difficultyColor[lesson.difficulty]
                    }`}
                  >
                    {lesson.difficulty}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mt-2">{lesson.description}</p>
              </div>
              <div className="ml-4 flex-shrink-0">
                {expandedId === index ? (
                  <ChevronUp className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </div>
            </button>

            {expandedId === index && (
              <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Example:</h4>
                  <div className="bg-white p-3 rounded border border-gray-300 font-mono text-sm text-gray-700 whitespace-pre-wrap">
                    {lesson.example}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Tips & Tricks:</h4>
                  <ul className="space-y-2">
                    {lesson.tips.map((tip, tipIdx) => (
                      <li key={tipIdx} className="flex gap-2 text-sm text-gray-700">
                        <span className="text-accent-500 font-bold">✓</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded p-3">
                  <p className="text-xs font-semibold text-blue-900 mb-2">💡 HOW TO USE IN THIS TOOL:</p>
                  <p className="text-xs text-blue-800">
                    Create a custom Feature with this technique's modifier text, then apply it to your
                    prompts during testing to see how it impacts the quality score.
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-brand-50 to-accent-50 border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">🎯 Universal Best Practices</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: 'Be Specific',
              desc: 'Vague prompts → vague answers. Include context, constraints, and examples.',
            },
            {
              title: 'Use Clear Language',
              desc: 'Simple, direct language works better than flowery or complex phrasing.',
            },
            {
              title: 'Provide Structure',
              desc: 'Use line breaks, numbered lists, and clear sections for readability.',
            },
            {
              title: 'Test & Iterate',
              desc: 'Start with a basic prompt, test it, refine based on results.',
            },
            {
              title: 'Define Success',
              desc: 'Tell the AI what good output looks like with examples.',
            },
            {
              title: 'Know Your Model',
              desc: 'Different models have different strengths. Adjust prompts accordingly.',
            },
          ].map((practice, idx) => (
            <div key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-1">{practice.title}</h4>
              <p className="text-sm text-gray-600">{practice.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}