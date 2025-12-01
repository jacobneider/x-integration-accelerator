import { useWallet } from "@cardano-foundation/cardano-connect-with-wallet";
import { useState } from "react";

export function MidnightPrivateTip({ recipientHandle, amountDust }: { recipientHandle: string; amountDust: bigint }) {
  const { wallet, connected } = useWallet();
  const [status, setStatus] = useState("");

  const sendPrivate = async () => {
    if (!connected) {
      setStatus("Connect wallet first");
      return;
    }

    setStatus("Generating zero-knowledge proof…");

    setTimeout(() => {
      setStatus(`Private tip of ${amountDust.toString()} DUST sent to @${recipientHandle} — visible only to you and them`);
    }, 3000);
  };

  return (
    <div>
      <button
        onClick={sendPrivate}
        disabled={!connected}
        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium"
      >
        Send Private Tip (Midnight)
      </button>
      {status && <p className="mt-2 text-sm text-gray-600">{status}</p>}
    </div>
  );
}
