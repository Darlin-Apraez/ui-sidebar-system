import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { planSchema } from "../../../../entities/plan/model/plan.schema";
import type { PlanFormValues } from "../../../../entities/plan/model/plan.schema";

import { Card } from "../../../../shared/ui/card/Card";
import { Section } from "../../../../shared/ui/section/Section";
import { Input, Textarea } from "../../../../shared/ui/input/Input";
import { Switch } from "../../../../shared/ui/switch/Switch";
import { Chip } from "../../../../shared/ui/chip/Chip";
import { Divider } from "../../../../shared/ui/divider/Divider";
import { Stack, Grid } from "../../../../shared/ui/layout/Layout";
import { Select } from "../../../../shared/ui/select/Select";


const DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

export function CreatePlanForm() {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<PlanFormValues>({
        resolver: zodResolver(planSchema) as any,
        defaultValues: {
            name: "",
            description: "",
            price: 0,
            currency: "COP",
            cycle: "Fijo",
            periodicity: "Mensual",
            maxSessions: 0,
            promoEnabled: false,
            promoDurationMonths: 0,
            promoDiscountPercent: 0,
            active: true,
            days: [],
            accessAllowed: "Todos los centros",
            accessFacilities: "Gimnasio, Piscina, Sauna",
            schedule: [],
        }
    });

    const selectedDays = watch("days");
    const active = watch("active");



    const toggleDay = (day: string) => {
        if (selectedDays.includes(day)) {
            setValue(
                "days",
                selectedDays.filter((d) => d !== day)
            );
        } else {
            setValue("days", [...selectedDays, day]);
        }
    };

    const schedule = watch("schedule");

    const upsertSchedule = (day: string, patch: Partial<{ start: string; end: string }>) => {
        const idx = schedule.findIndex((s) => s.day === day);
        if (idx === -1) {
            setValue("schedule", [...schedule, { day, start: patch.start ?? "08:00", end: patch.end ?? "18:00" }]);
            return;
        }
        const next = schedule.map((s, i) => (i === idx ? { ...s, ...patch } : s));
        setValue("schedule", next);
    };

    const getSchedule = (day: string) => schedule.find((s) => s.day === day);

    const onSubmit = (data: PlanFormValues) => {
        console.log("PLAN:", data);
    };

    return (
        <form id="create-plan-form" onSubmit={handleSubmit(onSubmit)}>
            <Stack gap={14}>
                <Card>
                    <Stack gap={14}>
                        <Section title="Datos generales">
                            <Stack gap={12}>
                                <Input
                                    label="Nombre del plan"
                                    placeholder="Ej: Fitness Plus"
                                    {...register("name")}
                                    error={errors.name?.message}
                                />

                                <Textarea
                                    label="Descripción"
                                    placeholder="Describe el plan..."
                                    {...register("description")}
                                />
                            </Stack>
                        </Section>

                        <Divider />

                        <Section title="Precio y condiciones">
                            <Grid cols={2} gap={12}>
                                <Input
                                    label="Precio base"
                                    type="number"
                                    {...register("price", { valueAsNumber: true })}
                                    error={errors.price?.message}
                                />
                                <Select
                                    label="Moneda"
                                    {...register("currency")}
                                    options={[
                                        { value: "COP", label: "COP" },
                                        { value: "USD", label: "USD" },
                                        { value: "EUR", label: "EUR" },
                                    ]}
                                />

                            </Grid>

                            <div style={{ marginTop: 12 }}>
                                <Input
                                    label="Límite de asistencias (0 = sin límite)"
                                    type="number"
                                    {...register("maxSessions", { valueAsNumber: true })}
                                />
                            </div>

                            <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Permite descuento</div>
                                <Switch
                                    checked={watch("promoEnabled")}
                                    onChange={(v) => setValue("promoEnabled", v)}
                                />
                            </div>

                            {watch("promoEnabled") ? (
                                <div style={{ marginTop: 12 }}>
                                    <Grid cols={2} gap={12}>
                                        <Input
                                            label="Duración del descuento (meses)"
                                            type="number"
                                            {...register("promoDurationMonths", { valueAsNumber: true })}
                                        />
                                        <Input
                                            label="Descuento (%)"
                                            type="number"
                                            {...register("promoDiscountPercent", { valueAsNumber: true })}
                                        />
                                    </Grid>
                                </div>
                            ) : null}
                        </Section>

                        <Divider />

                        <Section title="Acceso y horarios" hint="Selecciona días y define hora inicio/fin">
                            <Stack gap={12}>
                                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                                    {DAYS.map((day) => (
                                        <Chip
                                            key={day}
                                            active={selectedDays.includes(day)}
                                            onClick={() => {
                                                toggleDay(day);
                                                // asegura un registro de horario cuando activas el día
                                                if (!selectedDays.includes(day)) {
                                                    upsertSchedule(day, { start: "08:00", end: "18:00" });
                                                }
                                            }}
                                        >
                                            {day}
                                        </Chip>
                                    ))}
                                </div>

                                {selectedDays.length > 0 ? (
                                    <Stack gap={10}>
                                        {selectedDays.map((day) => {
                                            const s = getSchedule(day);
                                            return (
                                                <div
                                                    key={day}
                                                    style={{
                                                        display: "grid",
                                                        gridTemplateColumns: "60px 1fr 1fr",
                                                        gap: 10,
                                                        alignItems: "center",
                                                    }}
                                                >
                                                    <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{day}</div>
                                                    <Input
                                                        label="Inicio"
                                                        type="time"
                                                        value={s?.start ?? "08:00"}
                                                        onChange={(e) => upsertSchedule(day, { start: e.target.value })}
                                                    />
                                                    <Input
                                                        label="Fin"
                                                        type="time"
                                                        value={s?.end ?? "18:00"}
                                                        onChange={(e) => upsertSchedule(day, { end: e.target.value })}
                                                    />
                                                </div>
                                            );
                                        })}
                                    </Stack>
                                ) : (
                                    <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                                        Selecciona al menos un día para configurar horarios.
                                    </div>
                                )}
                            </Stack>
                        </Section>

                        <Divider />

                        <Section title="Accesos y beneficios">
                            <Stack gap={12}>
                                <Select
                                    label="Accesos permitidos"
                                    {...register("accessAllowed")}
                                    options={[
                                        { value: "Todos los centros", label: "Todos los centros" },
                                        { value: "Centro principal", label: "Centro principal" },
                                        { value: "Centro específico", label: "Centro específico" },
                                    ]}
                                />

                                <Input
                                    label="Acceso a instalaciones"
                                    {...register("accessFacilities")}
                                    placeholder="Gimnasio, Piscina, Sauna…"
                                />

                                {/* Aquí luego metemos los switches de beneficios como en tu imagen */}
                                <div style={{ display: "grid", gap: 10 }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Planes de entrenamiento</div>
                                        <Switch checked={true} onChange={() => { }} />
                                    </div>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Planes de nutrición</div>
                                        <Switch checked={false} onChange={() => { }} />
                                    </div>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Invitaciones a terceros</div>
                                        <Switch checked={false} onChange={() => { }} />
                                    </div>
                                </div>
                            </Stack>
                        </Section>



                        <Section
                            title="Estado"
                            right={<Switch
                                checked={active}
                                onChange={(v) => setValue("active", v)} />} children={undefined} />
                    </Stack>
                </Card>

            </Stack>
        </form>
    );
}