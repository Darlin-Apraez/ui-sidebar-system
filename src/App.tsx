import { AppShell } from "./app/AppShell";
import { SidebarShell } from "./widgets/sidebar/SidebarShell";
import { CreatePlanForm } from "./features/plan/create-plan/ui/CreatePlanForm";
import { RoomDetailSidebar } from "./entities/room/room-detail/ui/RoomDetailSidebar";
import { IncidenceSidebar } from "./features/incidence/incidence-detail/ui/IncidenceSidebar";
import { WorkOrderSidebar } from "./features/work-order/work-order-detail/ui/WorkOrderSidebar";
import { UserProfileSidebar } from "./features/user/profile/ui/UserProfileSidebar";


const DEVICE_W = 500;
const DEVICE_H = 1000;

function Frame({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <div style={{ width: DEVICE_W, flex: "0 0 auto" }}>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", marginBottom: 10 }}>
        {label}
      </div>

      
        <SidebarShell title={title} height={DEVICE_H}>
          {children}
        </SidebarShell>
      
    </div>
  );
}

export default function App() {
  return (
    <AppShell>
      <Frame label="Cuotas / Membresías" title="Crear nuevo plan">
        <CreatePlanForm />
      </Frame>

      <Frame label="Sidebar Container" title="Detalle de la sala">
        <RoomDetailSidebar />
      </Frame>

      <Frame label="Product Edit Sidebar" title="Incidencia #INC-310">
        <IncidenceSidebar />
      </Frame>

      <Frame label="Product Edit Sidebar" title="Orden de trabajo #OT-204">
        <WorkOrderSidebar />
      </Frame>

      <Frame label="Frame" title="Perfil de usuario">
        <UserProfileSidebar />
      </Frame>
    </AppShell>
  );
}