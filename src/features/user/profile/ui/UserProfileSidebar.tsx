import { useState } from "react";
import { mockUser } from "../../../../entities/user/model/user.mock";

import { Card } from "../../../../shared/ui/card/Card";
import { Section } from "../../../../shared/ui/section/Section";
import { Stack } from "../../../../shared/ui/layout/Layout";
import { Switch } from "../../../../shared/ui/switch/Switch";
import { Chip } from "../../../../shared/ui/chip/Chip";
import { Button } from "../../../../shared/ui/button/Button";
import { Divider } from "../../../../shared/ui/divider/Divider";
import { Avatar } from "../../../../shared/ui/avatar/Avatar";

export function UserProfileSidebar() {
  const [user, setUser] = useState(mockUser);

  return (
    <Stack gap={14}>
      <Card padding="sm">
        <Section
          title="Perfil"
          right={
            <Switch
              checked={user.active}
              onChange={(v) => setUser({ ...user, active: v })}
              label={user.active ? "Activo" : "Inactivo"}
            />
          }
        >
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Avatar name={user.name} src={user.photoUrl} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: 14, lineHeight: 1.2 }}>
                {user.name}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
                {user.role}
              </div>
            </div>
          </div>
        </Section>

        <div style={{ marginTop: 14 }}>
          <Divider />
        </div>

        <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
          <div style={{ fontSize: 13 }}>
            <span style={{ color: "var(--text-muted)" }}>Email: </span>
            <strong>{user.email}</strong>
          </div>

          <div style={{ fontSize: 13 }}>
            <span style={{ color: "var(--text-muted)" }}>Teléfono: </span>
            <strong>{user.phone}</strong>
          </div>

          <div style={{ fontSize: 13 }}>
            <span style={{ color: "var(--text-muted)" }}>Fecha de nacimiento: </span>
            <strong>{user.birthDate || "—"}</strong>
          </div>
        </div>
      </Card>

      <Card padding="sm">
        <Section title="Etiquetas" hint="Clasificación rápida">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {user.tags.map((t) => (
              <Chip key={t.id} active>
                {t.label}
              </Chip>
            ))}
          </div>

          <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
            <Button size="sm">Editar</Button>
            <Button size="sm" variant="primary">Agregar etiqueta</Button>
          </div>
        </Section>
      </Card>

      <Card padding="sm">
        <Section title="Acciones rápidas">
          <div style={{ display: "grid", gap: 10 }}>
            <Button>Ver historial</Button>
            <Button variant="ghost">Cambiar contraseña</Button>
            <Button variant="danger">Desactivar usuario</Button>
          </div>
        </Section>
      </Card>
    </Stack>
  );
}