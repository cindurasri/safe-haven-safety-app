from fastapi import FastAPI
from pydantic import BaseModel
from langchain_ollama import OllamaLLM
from langchain_core.prompts import ChatPromptTemplate
import asyncio
import time

app = FastAPI()

# Improved prompt template for more natural, concise, and polite responses
template = """
You are a helpful and polite assistant. Respond concisely and clearly without repeating the conversation history.

Context:
{context}

User question:
{question}

Response:
"""

model = OllamaLLM(model="smollm2:135m", streaming=True)
prompt = ChatPromptTemplate.from_template(template)
chain = prompt | model

MAX_CONTEXT_LENGTH = 200  # reduced max characters for context to limit input size

class ChatRequest(BaseModel):
    context: str = ""
    message: str

@app.post("/reply")
async def get_reply(chat_request: ChatRequest):
    context = chat_request.context
    message = chat_request.message

    # Truncate context to max length to reduce processing time
    if len(context) > MAX_CONTEXT_LENGTH:
        context = context[-MAX_CONTEXT_LENGTH:]

    try:
        print("Generating response from Ollama with LangChain:", message)
        start_time = time.time()

        # Directly call chain.invoke assuming it supports async or is fast enough
        # If chain.invoke is blocking, keep using asyncio.to_thread
        async def invoke_chain():
            return await asyncio.to_thread(chain.invoke, {"context": context, "question": message})

        result = await invoke_chain()

        elapsed = time.time() - start_time
        print(f"Response generated in {elapsed:.2f} seconds")

        return {"reply": result}
    except Exception as e:
        import traceback
        print("Error calling Ollama via LangChain:")
        traceback.print_exc()
        return {"reply": "Sorry, I am unable to process your request at the moment."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
