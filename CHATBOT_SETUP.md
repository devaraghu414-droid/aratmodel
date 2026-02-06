# Chatbot Setup Instructions

## Prerequisites

Before the chatbot will work, you need to:

### 1. Install the Google Generative AI package

Open your terminal in the project directory and run:

```bash
npm install @google/generative-ai
```

### 2. Get a Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

### 3. Add the API key to your .env file

Open the `.env` file in the root of your project and replace `your_gemini_api_key_here` with your actual API key:

```env
DATABASE_URL="file:./dev.db"
GEMINI_API_KEY=your_actual_api_key_here
```

**Important:** Never commit your `.env` file to version control. It should already be in `.gitignore`.

## Running the Application

After completing the setup:

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open your browser to `http://localhost:3000`

3. You should see a floating chatbot button in the bottom right corner

4. Click the button to open the chatbot and start asking questions about ARAT!

## Testing the Chatbot

Try asking questions like:
- "What is ARAT?"
- "How do I take an assessment?"
- "What do the scores mean?"
- "What is data foundation?"
- "How long does the assessment take?"
- "What are the three dimensions of ARAT?"

## Deploying to Netlify

When deploying to Netlify, you need to add the environment variable:

1. Go to your Netlify site dashboard
2. Navigate to **Site settings** → **Environment variables**
3. Click **Add a variable**
4. Add:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** Your Gemini API key
5. Click **Save**
6. Redeploy your site

## Troubleshooting

### "Missing dependency" error
- Make sure you ran `npm install @google/generative-ai`
- Restart your development server after installing

### "API key not configured" error
- Check that `GEMINI_API_KEY` is in your `.env` file
- Make sure there are no extra spaces or quotes around the key
- Restart your development server after adding the key

### Chatbot button not appearing
- Check the browser console for errors
- Make sure the `ChatbotWidget` is imported in `layout.tsx`
- Clear your browser cache and refresh

### API rate limiting
- The free tier of Gemini API has rate limits
- If you hit the limit, wait a few minutes before trying again
- Consider upgrading to a paid plan for production use

## Customization

### Changing the chatbot context
Edit the `ARAT_CONTEXT` constant in `src/app/api/chatbot/route.ts` to modify what the chatbot knows about your application.

### Styling
The chatbot uses Tailwind CSS classes. You can customize colors, sizes, and animations in:
- `src/components/chatbot/chatbot.tsx` - Main chat interface
- `src/components/chatbot/chatbot-widget.tsx` - Floating button
- `src/app/globals.css` - Custom animations

### Disabling the notification badge
In `chatbot-widget.tsx`, remove or comment out the notification badge section (lines with the red "!" badge).
