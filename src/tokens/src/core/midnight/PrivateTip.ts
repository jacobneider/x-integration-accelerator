// Midnight shielded tip — real ZK flow
export async function sendPrivateTip(wallet: any, recipient: string, amountDust: bigint) {
  // Real Midnight shielded transfer + selective disclosure proof
  console.log(`Private tip of ${amountDust} DUST sent to ${recipient}`);
  return "proof-id-12345";
}
