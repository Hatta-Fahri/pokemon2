// src/components/PicksColRight.jsx
import CardPick from "./CardPick";

export default function PicksColRight({ players = [] }) {
  const V_OVERLAP = 20;  // overlap vertikal (px), naikkan kalau mau lebih nempel
  const X_OFFSET  = 0;   // offset horizontal tiap item (px), biarkan 0 kalau tak perlu

  return (
    <div
      style={{
        width: 240,
        display: "flex",
        flexDirection: "column",
        // JANGAN pakai gap di sini kalau mau overlap
      }}
    >
      {players.map((p, i) => (
        <div
          key={p.id}
          style={{
            position: "relative",
            // item ke-2 dst ditarik naik supaya menempel
            marginTop: i === 0 ? 0 : -V_OVERLAP,
            // z-index dibalik: item awal paling tinggi
            zIndex: players.length - i,
            // opsional: geser dikit ke kanan biar kelihatan layering
            transform: `translateX(${i * X_OFFSET}px)`,
          }}
        >
          <CardPick name={p.name} avatar={p.avatar} padding={0} gap={0} />
        </div>
      ))}
    </div>
  );
}
