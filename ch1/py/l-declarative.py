from langchain_openai.chat_models import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate

# 構成要素を定義する
template = ChatPromptTemplate.from_messages([
    ('system', 'You are a helpful assistant.'),
    ('human', '{question}'),
])

model = ChatOpenAI()

# | 演算子で組み合わせる
chatbot = template | model

# 実行する
chatbot.invoke({"question": "Which model providers offer LLMs?"})

# streaming

for part in chatbot.stream({"question": "Which model providers offer LLMs?"}):
    print(part)
