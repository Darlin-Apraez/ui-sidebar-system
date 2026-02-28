import { useState } from "react";
import { mockIncidence } from "../../../../entities/incidence/model/incidence.mock";
import { Card } from "../../../../shared/ui/card/Card";
import { Section } from "../../../../shared/ui/section/Section";
import { Badge } from "../../../../shared/ui/badge/Badge";
import { Button } from "../../../../shared/ui/button/Button";
import { Textarea } from "../../../../shared/ui/input/Input";
import { Stack } from "../../../../shared/ui/layout/Layout";
import { MediaUploader } from "../../../../shared/ui/media-uploader/MediaUploader";

export function IncidenceSidebar() {
    const [incidence, setIncidence] = useState(mockIncidence);
    const [newComment, setNewComment] = useState("");

    const addComment = () => {
        if (!newComment.trim()) return;

        setIncidence({
            ...incidence,
            comments: [
                ...incidence.comments,
                {
                    id: Date.now().toString(),
                    author: "Usuario",
                    message: newComment,
                    date: new Date().toLocaleDateString(),
                },
            ],
        });

        setNewComment("");
    };

    const statusTone =
        incidence.status === "Resuelto"
            ? "success"
            : incidence.status === "En progreso"
                ? "warning"
                : "danger";

    return (
        <Stack gap={14}>
            <Card padding="sm">
                <Section title="Información básica">
                    <Stack gap={8}>
                        <div style={{ fontWeight: 600 }}>{incidence.title}</div>
                        <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                            {incidence.description}
                        </div>
                        <div>
                            Estado: <Badge tone={statusTone}>{incidence.status}</Badge>
                        </div>
                        <div>
                            Responsable: <strong>{incidence.responsible}</strong>
                        </div>
                    </Stack>
                </Section>
            </Card>

            <Card padding="sm">
                <Section title="Comentarios">
                    <Stack gap={10}>
                        {incidence.comments.map((c) => (
                            <div
                                key={c.id}
                                style={{
                                    padding: 10,
                                    border: "1px solid var(--border)",
                                    borderRadius: 12,
                                }}
                            >
                                <div style={{ fontWeight: 600, fontSize: 13 }}>{c.author}</div>
                                <div style={{ fontSize: 13 }}>{c.message}</div>
                                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                                    {c.date}
                                </div>
                            </div>
                        ))}
                    </Stack>

                    <div style={{ marginTop: 14 }}>
                        <Textarea
                            placeholder="Escribe un comentario..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                        />
                        <div style={{ marginTop: 10 }}>
                            <Button size="sm" variant="primary" onClick={addComment}>
                                Añadir comentario
                            </Button>
                        </div>
                    </div>
                </Section>
            </Card>

            <Card padding="sm">
                <Section title="Medios">
                    <MediaUploader />
                </Section>
            </Card>
        </Stack>
    );
}