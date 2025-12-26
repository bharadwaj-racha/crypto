import { useQuery } from "@tanstack/react-query";
import { fetchTokens } from "../api/fetchTokens";
import { Token } from "../types";

export function useTokenQuery(status: Token["status"]) {
  return useQuery({
    queryKey: ["tokens", status],
    queryFn: () => fetchTokens(status),
  });
}
