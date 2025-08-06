from langchain_openai.chat_models import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import chain

# 構成要素を定義する
template = ChatPromptTemplate.from_messages([
    ('system', 'You are a helpful assistant.'),
    ('human', '{question}'),
])

model = ChatOpenAI(model="gpt-3.5-turbo")

# それらを関数にまとめる
# @chainデコレーターは、定義した関数に同じRunnableインターフェースを付与する
@chain
def chatbot(values):
    prompt = template.invoke(values)
    return model.invoke(prompt)

# 実行例
chatbot.invoke({"question": "Which model providers offer LLMs?"})
