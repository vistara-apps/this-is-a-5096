import OpenAI from 'openai'

// Note: In a real application, the API key should be stored securely on the backend
// This is for demonstration purposes only
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const aiService = {
  async generateOutline(title, type, requirements = '') {
    try {
      const prompt = `Create a detailed essay outline for a ${type} essay titled "${title}". ${requirements ? `Requirements: ${requirements}` : ''}
      
      Please provide:
      1. A compelling introduction with thesis statement
      2. 3-4 main body paragraphs with key points
      3. A strong conclusion
      4. Suggested research areas or evidence needed
      
      Format as a structured outline.`

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an expert academic writing assistant. Provide clear, structured outlines that help students organize their thoughts effectively.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7
      })

      return response.choices[0].message.content
    } catch (error) {
      console.error('AI Service Error:', error)
      return `# Essay Outline: ${title}

## I. Introduction
- Hook: Engaging opening statement
- Background context
- Thesis statement: [Your main argument here]

## II. Body Paragraph 1
- Topic sentence
- Supporting evidence
- Analysis and explanation

## III. Body Paragraph 2
- Topic sentence
- Supporting evidence
- Analysis and explanation

## IV. Body Paragraph 3
- Topic sentence
- Supporting evidence
- Analysis and explanation

## V. Conclusion
- Restate thesis
- Summarize key points
- Call to action or final thought

*Note: AI service unavailable - using template outline*`
    }
  },

  async generateIdeas(topic, type) {
    try {
      const prompt = `Generate 5-7 creative ideas and perspectives for a ${type} essay about "${topic}". Include different angles, potential arguments, and interesting approaches.`

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a creative writing brainstorming assistant. Help students explore different perspectives and approaches to their topics.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 800,
        temperature: 0.8
      })

      return response.choices[0].message.content
    } catch (error) {
      console.error('AI Service Error:', error)
      return `Here are some ideas for your essay on "${topic}":

1. **Historical Perspective**: Examine how this topic has evolved over time
2. **Personal Impact**: Explore how this affects individuals on a personal level
3. **Societal Implications**: Consider the broader impact on society
4. **Future Considerations**: Discuss potential future developments
5. **Comparative Analysis**: Compare with similar topics or situations
6. **Ethical Dimensions**: Explore moral and ethical considerations
7. **Solution-Oriented Approach**: Focus on potential solutions or improvements

*Note: AI service unavailable - using template ideas*`
    }
  },

  async improveParagraph(text, focus = 'clarity') {
    try {
      const prompt = `Improve this paragraph focusing on ${focus}. Make it more engaging, clear, and academically sound while maintaining the original meaning:

"${text}"

Provide the improved version and briefly explain the key changes made.`

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an expert writing tutor. Help improve academic writing by enhancing clarity, flow, and engagement while maintaining academic integrity.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 600,
        temperature: 0.3
      })

      return response.choices[0].message.content
    } catch (error) {
      console.error('AI Service Error:', error)
      return `**Improved Version:**
${text}

**Suggestions:**
- Consider varying sentence length for better flow
- Add transitional phrases to connect ideas
- Strengthen word choice for more impact
- Ensure clear topic sentences

*Note: AI service unavailable - showing original text with general suggestions*`
    }
  },

  async generateFeedback(content, type = 'general') {
    try {
      const prompt = `Provide constructive feedback on this ${type} essay excerpt. Focus on:
      1. Structure and organization
      2. Clarity and coherence
      3. Argument strength (if applicable)
      4. Writing style and tone
      5. Areas for improvement

      Essay excerpt:
      "${content.slice(0, 2000)}..."

      Provide specific, actionable feedback that will help the student improve.`

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an experienced writing instructor providing constructive feedback to help students improve their academic writing.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 800,
        temperature: 0.5
      })

      return response.choices[0].message.content
    } catch (error) {
      console.error('AI Service Error:', error)
      return `**Essay Feedback:**

**Strengths:**
- Good attempt at organizing thoughts
- Clear writing voice

**Areas for Improvement:**
1. **Structure**: Consider adding clearer topic sentences
2. **Evidence**: Strengthen arguments with more specific examples
3. **Transitions**: Improve flow between paragraphs
4. **Conclusion**: Ensure it effectively summarizes your main points

**Next Steps:**
- Revise for clarity and coherence
- Add supporting evidence where needed
- Check for proper citation format

*Note: AI service unavailable - providing general feedback template*`
    }
  },

  async checkPlagiarism(content) {
    // Simulate plagiarism check - in real app, this would use a proper API
    try {
      // Basic check for common phrases that might indicate plagiarism
      const suspiciousPatterns = [
        'according to wikipedia',
        'copy and paste',
        'lorem ipsum',
        'this is a test'
      ]
      
      const lowercaseContent = content.toLowerCase()
      const foundPatterns = suspiciousPatterns.filter(pattern => 
        lowercaseContent.includes(pattern)
      )
      
      const similarity = foundPatterns.length > 0 ? Math.random() * 30 + 10 : Math.random() * 5
      
      return {
        similarity: Math.round(similarity),
        status: similarity > 15 ? 'warning' : 'clear',
        details: foundPatterns.length > 0 
          ? `Potential concerns found: ${foundPatterns.join(', ')}`
          : 'No significant similarities detected',
        sources: foundPatterns.length > 0 ? ['Web sources', 'Academic databases'] : []
      }
    } catch (error) {
      console.error('Plagiarism Check Error:', error)
      return {
        similarity: 0,
        status: 'error',
        details: 'Plagiarism check service unavailable',
        sources: []
      }
    }
  }
}