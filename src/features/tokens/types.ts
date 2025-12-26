export interface Token {
  id: string;
  name: string;
  symbol: string;
  price: number;
  volume: number;
  status: "new" | "final" | "migrated";
}
