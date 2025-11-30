import { XHydraTipButton } from "../src/core/hydra/XHydraTipButton";

export default function App() {
  return (
    <div>
      <h1>X + Cardano Tipping Demo</h1>
      <XHedraTipButton recipient="charles" amountAda={0.5} />
    </div>
  );
}
