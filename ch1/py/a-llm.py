from langchain_openai.llms import OpenAI

model = OpenAI(model="gpt-4o-mini")

model.invoke("The sky is")