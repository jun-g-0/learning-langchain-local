import { ChatOpenAI } from '@langchain/openai';
import { ChatPromptTemplate } from '@langchain/core/prompts';
import { RunnableLambda } from '@langchain/core/runnables';

// 構成要素を定義する
const template = ChatPromptTemplate.fromMessages([
  ['system', 'You are a helpful assistant.'],
  ['human', '{question}'],
]);

const model = new ChatOpenAI();

// それらを関数にまとめる
// RunnableLambdaは、定義した関数に同じRunnableインターフェースを付与する
const chatbot = RunnableLambda.from(async (values) => {
  const prompt = await template.invoke(values);
  return await model.invoke(prompt);
});

// 実行例
await chatbot.invoke({
  question: 'Which model providers offer LLMs?',
});
