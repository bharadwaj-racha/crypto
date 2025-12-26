import { Token } from "../types";

export async function fetchTokens(status: Token["status"]): Promise<Token[]> {
  await new Promise((r) => setTimeout(r, 600));

  return [
    {
      id: "eth",
      name: "Ethereum",
      symbol: "ETH",
      price: 1800,
      volume: 120000,
      status,
    },
    {
      id: "btc",
      name: "Bitcoin",
      symbol: "BTC",
      price: 62000,
      volume: 450000,
      status,
    },
  ];
}
