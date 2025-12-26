import { Token } from "../types";
import { PriceCell } from "./PriceCell";
import { TokenPopover } from "./TokenPopover";
import { TokenModal } from "./TokenModal";

export function TokenRow({ token }: { token: Token }) {
  return (
    <div className="grid grid-cols-5 p-4 hover:bg-[var(--row-hover)]">
      <span>{token.name}</span>
      <span>{token.symbol}</span>
      <PriceCell price={token.price} />
      <span>${token.volume}</span>
      <div className="flex gap-2">
        <TokenPopover />
        <TokenModal name={token.name} />
      </div>
    </div>
  );
}
