from langchain_openai import ChatOpenAI
from langchain_core.pydantic_v1 import BaseModel

class AnswerWithJustification(BaseModel):
    '''ユーザーの質問への回答と、その回答の正当性（根拠）を含むデータモデル'''
    answer: str
    '''ユーザーの質問への回答'''
    justification: str
    '''回答の正当性を示す根拠'''

llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)
structured_llm = llm.with_structured_output(AnswerWithJustification)

structured_llm.invoke("""What weighs more, a pound of bricks or a pound of feathers""")