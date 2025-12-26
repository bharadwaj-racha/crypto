"use client";

import { useTokenQuery } from "../hooks/useTokenQuery";
import { useSortedTokens } from "../hooks/useSortedTokens";
import { useLivePrice } from "../hooks/useLivePrice";
import { TokenRow } from "./TokenRow";
import { SkeletonRow } from "./SkeletonRow";

export function TokenTable({
  status,
}: {
  status: "new" | "final" | "migrated";
}) {
  // ✅ ALL hooks at the top — ALWAYS called
  useLivePrice();
  const { data = [], isLoading, isError } = useTokenQuery(status);
  const { sorted, setKey, setDirection } = useSortedTokens(data);

  // ✅ Conditional rendering ONLY after hooks
  if (isLoading) {
    return <SkeletonRow />;
  }

  if (isError) {
    return <div className="p-4 text-red-500">Failed to load tokens</div>;
  }

  return (
    <>
      <div className="flex gap-4 p-2">
        <button onClick={() => setKey("price")}>Sort Price</button>
        <button onClick={() => setKey("volume")}>Sort Volume</button>
        <button onClick={() => setDirection("asc")}>Asc</button>
        <button onClick={() => setDirection("desc")}>Desc</button>
      </div>

      <div className="border border-[var(--border-subtle)] rounded">
        {sorted.map((token) => (
          <TokenRow key={token.id} token={token} />
        ))}
      </div>
    </>
  );
}
