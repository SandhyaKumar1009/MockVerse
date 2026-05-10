// Quick test script to verify Gemini API key works
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env file
dotenv.config({ path: join(__dirname, '.env') });

const apiKey = process.env.VITE_GEMINI_API_KEY;

console.log("Testing Gemini API Configuration...");
console.log("API Key exists:", !!apiKey);
console.log("API Key (first 10 chars):", apiKey?.substring(0, 10) + "...");

if (!apiKey) {
  console.error("❌ ERROR: VITE_GEMINI_API_KEY not found in .env file");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function testAPI() {
  try {
    console.log("\n🔍 Testing gemini-pro model...");
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent("Say hello in one word");
    const response = await result.response;
    const text = response.text();
    console.log("✅ API Response:", text);
    console.log("✅ SUCCESS: Gemini API is working correctly!");
    return true;
  } catch (error) {
    console.error("❌ ERROR testing API:");
    console.error("Error message:", error.message);
    if (error.message.includes("API_KEY_INVALID")) {
      console.error("\n💡 Your API key appears to be invalid.");
      console.error("   Please verify your VITE_GEMINI_API_KEY in the .env file");
      console.error("   Get a new key from: https://makersuite.google.com/app/apikey");
    } else if (error.message.includes("models/gemini")) {
      console.error("\n💡 The model name might be incorrect or unavailable");
      console.error("   Trying to use: gemini-pro");
      console.error("   Your SDK version:", "@google/generative-ai 0.21.0");
    }
    return false;
  }
}

testAPI();
