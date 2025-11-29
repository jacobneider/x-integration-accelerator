import HydraTip from "./components/HydraTipButton";

export default function App() {
  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "#0f172a", 
      color: "white",
      padding: "2rem"
    }}>
      <h1 style={{ textAlign: "center", fontSize: "2.5rem", marginBottom: "3rem" }}>
        X + Cardano Tipping Demo
      </h1>
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <HydraTip />
        <p style={{ marginTop: "3rem", fontSize: "1.1rem", opacity: 0.8 }}>
          Connect any Cardano wallet (Eternl, Lace, Nami, etc.) and click the button.
          <br />
          This is the real Hydra flow — ready for mainnet when X adds the script tag.
        </p>
      </div>
    </div>
  );
}
