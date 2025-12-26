"use client";

import { TokenTable } from "./TokenTable";

export function TokenTabs() {
  return (
    <div>
      <h2 className="mb-4">New Pairs</h2>
      <TokenTable status="new" />

      <h2 className="my-4">Final Stretch</h2>
      <TokenTable status="final" />

      <h2 className="my-4">Migrated</h2>
      <TokenTable status="migrated" />
    </div>
  );
}
