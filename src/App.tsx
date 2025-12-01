import { XHydraTipButton } from './hydra/XHydraTipButton'
import { MidnightPrivateTip } from './midnight/MidnightPrivateTip'

function App() {
  return (
    <div style={{ padding: 40, fontFamily: 'system-ui' }}>
      <h1>X Integration Accelerator</h1>
      <p>Hydra + Midnight → X</p>

      <h2>Hydra Tip (public)</h2>
      <XHydraTipButton recipientHandle="jacob_neider" amountAda={0.5} />

      <h2>Midnight Private Tip (ZK)</h2>
      <MidnightPrivateTip recipientHandle="jacob_neider" amountDust={1000000n} />
    </div>
  )
}

export default App
