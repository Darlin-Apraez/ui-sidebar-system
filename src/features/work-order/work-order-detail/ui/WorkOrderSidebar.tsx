import { useMemo } from "react";
import { mockWorkOrder } from "../../../../entities/work-order/model/workOrder.mock";
import { Card } from "../../../../shared/ui/card/Card";
import { Section } from "../../../../shared/ui/section/Section";
import { Badge } from "../../../../shared/ui/badge/Badge";
import { Button } from "../../../../shared/ui/button/Button";
import { Stack, Grid } from "../../../../shared/ui/layout/Layout";
import { TableWrap, Table, Th, Td } from "../../../../shared/ui/table/Table";

export function WorkOrderSidebar() {
  const wo = mockWorkOrder;

  const statusTone =
    wo.status === "Finalizado" ? "success" : wo.status === "En progreso" ? "warning" : "danger";

  const totalCost = useMemo(
    () => wo.materials.reduce((acc, m) => acc + m.qty * m.cost, 0),
    [wo.materials]
  );

  return (
    <Stack gap={14}>
      <Card padding="sm">
        <Section title="Información básica" right={<Badge tone={statusTone}>{wo.status}</Badge>}>
          <Stack gap={10}>
            <div style={{ fontWeight: 700 }}>{wo.title}</div>
            <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{wo.description}</div>

            <Grid cols={1} gap={10}>
              <div style={{ fontSize: 13 }}>
                <span style={{ color: "var(--text-muted)" }}>Responsable: </span>
                <strong>{wo.responsible}</strong>
              </div>

              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                Creado: {wo.createdAt} · Última actualización: {wo.updatedAt}
              </div>
            </Grid>
          </Stack>
        </Section>
      </Card>

      <Card padding="sm">
        <Section title="Historial de cambios">
          <Stack gap={10}>
            {wo.changes.map((c) => (
              <div
                key={c.id}
                style={{
                  padding: 10,
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  display: "grid",
                  gap: 4,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ fontWeight: 650, fontSize: 13 }}>{c.field}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{c.date}</div>
                </div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                  {c.before} → <span style={{ color: "var(--text)" }}>{c.after}</span>
                </div>
              </div>
            ))}
          </Stack>
        </Section>
      </Card>

      <Card padding="sm">
        <Section title="Materiales usados" hint={`Total: $ ${totalCost.toLocaleString("es-CO")}`}>
          <TableWrap>
            <Table>
              <thead>
                <tr>
                  <Th>Código</Th>
                  <Th>Descripción</Th>
                  <Th>Cant.</Th>
                  <Th>Costo</Th>
                </tr>
              </thead>
              <tbody>
                {wo.materials.map((m) => (
                  <tr key={m.id} className={"tr"}>
                    <Td mono>{m.code}</Td>
                    <Td>{m.description}</Td>
                    <Td mono>
                      {m.qty} {m.unit}
                    </Td>
                    <Td mono>$ {(m.qty * m.cost).toLocaleString("es-CO")}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </TableWrap>
        </Section>
      </Card>

      <Card padding="sm">
        <Section title="Tiempo de ejecución">
          <Stack gap={8}>
            <div style={{ fontSize: 13 }}>
              <span style={{ color: "var(--text-muted)" }}>Inicio: </span>
              <strong>{wo.startAt || "—"}</strong>
            </div>
            <div style={{ fontSize: 13 }}>
              <span style={{ color: "var(--text-muted)" }}>Fin: </span>
              <strong>{wo.endAt || "—"}</strong>
            </div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
              Duración: calculada cuando exista fecha de fin.
            </div>
          </Stack>
        </Section>
      </Card>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Button variant="primary">Registrar avance</Button>
      </div>
    </Stack>
  );
}