import { mockRoom } from "../../model/room.mock";
import { Card } from "../../../../shared/ui/card/Card";
import { Section } from "../../../../shared/ui/section/Section";
import { Badge } from "../../../../shared/ui/badge/Badge";
import { Button } from "../../../../shared/ui/button/Button";
import { Stack } from "../../../../shared/ui/layout/Layout";

export function RoomDetailSidebar() {
  const room = mockRoom;

  return (
    <Stack gap={14}>
      <Card padding="sm">
        <Section title="Detalle de la sala">
          <Stack gap={8}>
            <div><strong>Sala:</strong> {room.name}</div>
            <div><strong>Planta:</strong> {room.plant}</div>
            <div><strong>QR:</strong> {room.qr}</div>
            <div>
              <strong>Estado:</strong>{" "}
              <Badge tone={room.status === "Activo" ? "success" : "danger"}>
                {room.status}
              </Badge>
            </div>
          </Stack>
        </Section>
      </Card>

      <Card padding="sm">
        <Section title="Listado de ítems en la sala">
          <Stack gap={10}>
            {room.items.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: 10,
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  display: "grid",
                  gap: 4,
                }}
              >
                <div style={{ fontWeight: 600 }}>{item.name}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                  {item.category}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <Badge tone={item.status === "Activo" ? "success" : "warning"}>
                    {item.status}
                  </Badge>
                  <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                    {item.updatedAt}
                  </span>
                </div>
              </div>
            ))}
          </Stack>
        </Section>

        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          <Button size="sm">Añadir ítem</Button>
          <Button size="sm" variant="primary">Crear incidencia</Button>
        </div>
      </Card>
    </Stack>
  );
}