import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export async function generateCoverLetter(
  resume: string,
  jobDescription: string
): Promise<string> {
  if (!import.meta.env.VITE_OPENAI_API_KEY) {
    throw new Error('OpenAI API key is not configured. Please add VITE_OPENAI_API_KEY to your .env file.');
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content:
            'You are an expert career coach. Write a professional, compelling cover letter that connects the candidate\'s resume to the job description. The cover letter should be well-structured, highlight relevant experience and skills, and demonstrate genuine interest in the position. Keep it concise (3-4 paragraphs) and professional.',
        },
        {
          role: 'user',
          content: `Resume:\n${resume}\n\nJob Description:\n${jobDescription}\n\nPlease write a tailored cover letter for this job application.`,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const coverLetter = completion.choices[0]?.message?.content;

    if (!coverLetter) {
      throw new Error('No response generated from OpenAI');
    }

    return coverLetter;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to generate cover letter: ${error.message}`);
    }
    throw new Error('An unexpected error occurred while generating the cover letter');
  }
}
