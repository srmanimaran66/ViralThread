# OpenAI API Key Setup Guide

The AI generation feature requires a valid OpenAI API key. Here's how to get one:

## Step 1: Create OpenAI Account
1. Go to https://platform.openai.com/
2. Sign up or log in to your account

## Step 2: Add Payment Method
1. Go to https://platform.openai.com/settings/organization/billing
2. Add a credit card or payment method
3. Add some credits (minimum $5 recommended)

## Step 3: Generate API Key
1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Give it a name (e.g., "Twitter Thread App")
4. Copy the key (starts with "sk-")

## Step 4: Add to Replit
1. In your Replit project, go to Secrets (lock icon in sidebar)
2. Add a secret named `OPENAI_API_KEY`
3. Paste your API key as the value
4. The app should restart automatically

## Troubleshooting
- Make sure your OpenAI account has billing set up
- Ensure you have sufficient credits
- The key should be about 50+ characters long
- Keys starting with "sk-" are correct format

## Current Status
Your app is fully functional except for AI generation. All other features work:
- Manual thread composition
- Drag & drop tweet reordering
- Real-time Twitter preview
- Scheduling system
- Draft management