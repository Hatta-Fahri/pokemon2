import emblem from "../assets/emblem-purple.png";

/**
 * CardPick (right-only rounded)
 * - Badge kiri fixed
 * - Panel kanan punya radius HANYA di sisi kanan (atas & bawah)
 */
export default function CardPick({
  name = "Trainer",
  avatar,
  avatarHeight = 56,
  stripHeight = 24,
  padding = 6,
  gap = 0,
}) {
  const radiusRight = 14;
  const panelHeight = avatarHeight + stripHeight;
  const badgeSize = panelHeight;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "stretch",
        gap,
        width: "100%",
        padding,
        borderRadius: 0,          // tidak dipakai
        background: "transparent",
        boxShadow: "none",
        backdropFilter: "blur(6px)",
      }}
    >
      {/* Badge kiri */}
      <div
        style={{
          width: badgeSize,
          height: badgeSize,
          borderRadius: 12,
          background: "linear-gradient(180deg, #5519A0, #421182)",
          display: "grid",
          placeItems: "center",
          overflow: "hidden",
          flex: "0 0 auto",
        }}
      >
        <img
          src={emblem}
          alt="badge"
          style={{ width: "88%", height: "88%", objectFit: "contain", opacity: 0.95 }}
        />
      </div>

      {/* Panel kanan: avatar + name strip (radius hanya kanan) */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          height: panelHeight,
          display: "flex",
          flexDirection: "column",
          borderTopRightRadius: radiusRight,
          borderBottomRightRadius: radiusRight,
          overflow: "hidden", // penting supaya rounding kanan rapi
          background: "transparent",
        }}
      >
        {/* Avatar (tanpa radius; dipegang wrapper) */}
        <div
          style={{
            height: avatarHeight,
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            overflow: "hidden",
            background: "rgba(255,255,255,0.08)",
          }}
        >
          <img
            src={avatar || emblem}
            alt={name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        {/* Name strip (tanpa radius kiri; kanan ikut wrapper) */}
        <div
          style={{
            height: stripHeight,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
            background: "rgba(201,182,255,0.95)",
            display: "flex",
            alignItems: "center",
            padding: "0 10px",
            color: "#2b1b54",
            fontWeight: 700,
            fontSize: 13,
            letterSpacing: 0.2,
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25)",
          }}
        >
          <span
            style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
            title={name}
          >
            {name}
          </span>
        </div>
      </div>
    </div>
  );
}
