# Text Clarification

A simple Next.js app that rewrites your text to be clearer and more concise using OpenAI.

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure OpenAI**

   Copy `.env.local.example` to `.env.local` and add your [OpenAI API key](https://platform.openai.com/api-keys):

   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` and set:

   ```
   OPENAI_API_KEY=sk-your-key-here
   ```

3. **Run the app**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000), paste text into the textarea, click **Clarify**, and see the rewritten result below.
