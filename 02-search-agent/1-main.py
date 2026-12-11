from typing import Any

from dotenv import load_dotenv

load_dotenv()
from langchain.agents import create_agent
from langchain.tools import tool
from langchain_core.messages import AnyMessage, HumanMessage
from langchain_core.tools.base import BaseTool
from langchain_openai import ChatOpenAI
from tavily import TavilyClient

tavily: TavilyClient = TavilyClient()


@tool
def search(query: str) -> str:
    """
    Tool that searches over internet
    Args:
        query: The query to search for
    Returns:
        The search result
    """
    print(f"Searching for {query}")
    return tavily.search(query=query)  # type: ignore


llm: ChatOpenAI = ChatOpenAI(model="gpt-5")
tools: list[BaseTool] = [search]
agent = create_agent(model=llm, tools=tools)


def main() -> None:
    print("Hello from langchain-course!")
    messages: list[AnyMessage | dict[str, Any]] = [
        HumanMessage(
            content="Search for 3 job postings for a VP of Product Engineering in Bangalore on linkedin and list their details"
        )
    ]
    result = agent.invoke({"messages": messages})
    print(result)


if __name__ == "__main__":
    main()
