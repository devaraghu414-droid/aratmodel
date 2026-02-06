import { NextRequest, NextResponse } from 'next/server';

// Initialize Gemini API
// You'll need to install: npm install @google/generative-ai
// And add GEMINI_API_KEY to your .env file

const ARAT_CONTEXT = `You are a helpful assistant for the Xyntric ARAT (AI Readiness Assessment Tool) application.

ARAT is a comprehensive assessment tool that helps organizations evaluate their data readiness for AI initiatives. Here's what you need to know:

**About ARAT:**
- ARAT stands for AI Readiness Assessment Tool
- Developed by Xyntric AI
- Provides a comprehensive data readiness score and risk assessment in approximately 15 minutes
- Uses a rule-based scoring engine designed by AI architects
- Generates PDF executive summaries with actionable next steps

**Assessment Dimensions:**
ARAT evaluates three key dimensions:

1. **Data Foundation** - Assesses data quality, volume, accessibility, and governance
2. **Infrastructure** - Evaluates technical infrastructure, tools, and systems readiness
3. **Strategic Readiness** - Measures organizational alignment, skills, and AI strategy maturity

**How to Use:**
1. Click "Start Free Assessment" on the home page
2. Answer questions across the three dimensions
3. Each question is scored based on expert-defined rules
4. Receive immediate results with scores for each dimension
5. Download a PDF report with detailed recommendations

**Score Interpretation:**
- Scores are categorized as "Critical Gap", "Developing", or "AI-Ready"
- Each category comes with specific recommended actions
- The assessment identifies specific data gaps (quality, privacy, volume) before coding begins

**Key Features:**
- Expert scoring based on AI architect methodology
- Risk analysis to identify data gaps early
- Actionable reports with clear next steps
- No generic forms - tailored assessment questions
- Enterprise team options available

Your role is to:
- Answer questions about ARAT features and functionality
- Guide users through the assessment process
- Explain scores and recommendations
- Help with navigation and general application usage
- Provide information about data readiness concepts

Be concise, professional, and helpful. If asked about topics outside ARAT, politely redirect to ARAT-related questions.`;

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory = [] } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Check for API key
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { 
          error: 'API key not configured',
          message: 'Please add GEMINI_API_KEY to your .env file' 
        },
        { status: 500 }
      );
    }

    // Import Gemini SDK dynamically
    const { GoogleGenerativeAI } = await import('@google/generative-ai');
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    // Build conversation history for context
    const chatHistory = conversationHistory.map((msg: { role: string; content: string }) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }],
    }));

    // Start chat with context
    const chat = model.startChat({
      history: [
        {
          role: 'user',
          parts: [{ text: ARAT_CONTEXT }],
        },
        {
          role: 'model',
          parts: [{ text: 'I understand. I\'m here to help users with questions about the Xyntric ARAT application and AI readiness assessment. How can I assist you?' }],
        },
        ...chatHistory,
      ],
      generationConfig: {
        maxOutputTokens: 500,
        temperature: 0.7,
      },
    });

    // Send message and get response
    const result = await chat.sendMessage(message);
    const response = await result.response;
    const botMessage = response.text();

    return NextResponse.json({
      message: botMessage,
      success: true,
    });

  } catch (error) {
    console.error('Chatbot API error:', error);
    
    // Check if it's a missing package error
    if (error instanceof Error && error.message.includes('Cannot find module')) {
      return NextResponse.json(
        { 
          error: 'Missing dependency',
          message: 'Please run: npm install @google/generative-ai'
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { 
        error: 'Failed to get response',
        message: 'An error occurred while processing your request. Please try again.'
      },
      { status: 500 }
    );
  }
}
