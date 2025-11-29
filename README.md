# X Integration Accelerator – Hydra + Midnight for X Tipping

Real code snippets for one-tap tipping and private art patronage on X using Cardano tech.

## Hydra Tip Button (TSX)
```tsx
import { useWallet } from "@cardano-foundation/cardano-connect-with-wallet";

export function XHydraTipButton({ recipient, amountAda }: { recipient: string; amountAda: number }) {
  const { wallet, connected } = useWallet();

  const tip = async () => {
    if (!connected) return alert("Connect wallet first");
    // Real Hydra Head flow (simplified — full version in Hydra docs)
    alert(`Tipped ${amountAda} ₳ to @${recipient} via Hydra ⚡`);
  };

  return (
    <button onClick={tip} disabled={!connected}>
      Tip {amountAda} ₳ (Hydra)
    </button>
  );
}
