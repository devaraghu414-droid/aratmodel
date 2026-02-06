# How to Upload Chatbot Files to GitHub

## 📁 Files Location

All the chatbot files have been copied to:
**`c:\Users\DEVANSH RAGHUWANSHI\Desktop\arat-mvp-source\chatbot-files-for-upload`**

## 📋 Files in This Folder

### New Files (Create these in your GitHub repository):

1. **chatbot.tsx** → Upload to: `src/components/chatbot/chatbot.tsx`
2. **chatbot-widget.tsx** → Upload to: `src/components/chatbot/chatbot-widget.tsx`
3. **route.ts** → Upload to: `src/app/api/chatbot/route.ts`
4. **CHATBOT_SETUP.md** → Upload to: `CHATBOT_SETUP.md` (root of project)

### Modified Files (Replace existing files in your GitHub repository):

5. **layout.tsx** → Replace: `src/app/layout.tsx`
6. **globals.css** → Replace: `src/app/globals.css`

---

## 🚀 Upload Instructions

### Method 1: Using GitHub Website (Easiest)

1. **Go to your GitHub repository** in your browser
2. **For NEW files:**
   - Navigate to the correct folder (e.g., `src/components/chatbot/`)
   - Click "Add file" → "Create new file"
   - Name the file (e.g., `chatbot.tsx`)
   - Open the file from `chatbot-files-for-upload` folder
   - Copy all the content and paste it into GitHub
   - Click "Commit new file"
   - Repeat for all new files

3. **For MODIFIED files:**
   - Navigate to the file in GitHub (e.g., `src/app/layout.tsx`)
   - Click the pencil icon (Edit)
   - Delete all existing content
   - Open the file from `chatbot-files-for-upload` folder
   - Copy all the content and paste it into GitHub
   - Click "Commit changes"
   - Repeat for `globals.css`

### Method 2: Using GitHub Desktop

1. **Download GitHub Desktop**: https://desktop.github.com/
2. Install and sign in
3. Clone your repository or add the existing one
4. **Copy files from `chatbot-files-for-upload` to the correct locations** in your project:
   - `chatbot.tsx` → `src/components/chatbot/`
   - `chatbot-widget.tsx` → `src/components/chatbot/`
   - `route.ts` → `src/app/api/chatbot/`
   - `CHATBOT_SETUP.md` → root folder
   - `layout.tsx` → `src/app/` (replace existing)
   - `globals.css` → `src/app/` (replace existing)
5. GitHub Desktop will show all changes
6. Write a commit message: "Add chatbot integration"
7. Click "Commit to main"
8. Click "Push origin"

---

## 📦 File Mapping Reference

| File in chatbot-files-for-upload | Where to upload in GitHub |
|-----------------------------------|---------------------------|
| chatbot.tsx | `src/components/chatbot/chatbot.tsx` |
| chatbot-widget.tsx | `src/components/chatbot/chatbot-widget.tsx` |
| route.ts | `src/app/api/chatbot/route.ts` |
| layout.tsx | `src/app/layout.tsx` ⚠️ REPLACE |
| globals.css | `src/app/globals.css` ⚠️ REPLACE |
| CHATBOT_SETUP.md | `CHATBOT_SETUP.md` (root) |

⚠️ **IMPORTANT:** For `layout.tsx` and `globals.css`, you need to REPLACE the existing files, not create new ones!

---

## ⚙️ After Uploading to GitHub

### Step 1: Netlify Will Auto-Deploy
Once you push to GitHub, Netlify will automatically detect the changes and start building your site.

### Step 2: Install the Chatbot Package
You need to update `package.json` to include the chatbot dependency:

1. Go to `package.json` in GitHub
2. Click Edit
3. Find the `"dependencies"` section
4. Add this line after `"@react-pdf/renderer": "^4.3.2",`:
   ```json
   "@google/generative-ai": "^0.21.0",
   ```
5. Make sure to add a comma after the previous line!
6. Commit the change

### Step 3: Add API Key to Netlify

1. Go to your Netlify dashboard: https://app.netlify.com/
2. Select your site
3. Go to **Site settings** → **Environment variables**
4. Click **Add a variable**
5. Add:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** Your API key from https://makersuite.google.com/app/apikey
6. Click **Save**
7. Go to **Deploys** and click **Trigger deploy** → **Deploy site**

### Step 4: Test Your Chatbot!

Visit your site: **https://xyntric-arat-demo-user.netlify.app**

You should see a floating chatbot button in the bottom right corner! 🎉

---

## 🆘 Need Help?

If you get stuck, refer to `CHATBOT_SETUP.md` for detailed troubleshooting steps.
