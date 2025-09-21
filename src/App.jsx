import Background from "./components/Background";
import CardPick from "./components/CardPick";

export default function App() {
  return (
    <main style={{ position: "relative", minHeight: "100vh" }}>
      <Background />
      <div
        style={{
          position: "relative",
          zIndex: 10,
          minHeight: "100vh",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          padding: 24,
        }}
      >
        <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 12 }}>
          <CardPick name="Trainer 1" />
          <CardPick name="Trainer 2" />
          <CardPick name="Trainer 3" />
        </div>
      </div>
    </main>
  );
}
