"use client";

import {
  Gauge,
  MapPinned,
  Phone,
  ShieldCheck,
  Truck,
  UserRound,
  Weight,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store";
import { selectShipment } from "@/store/features/dashboard-slice";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

function getStatusVariant(status: string) {
  if (status === "Доставлен") return "success";
  if (status === "Задерживается") return "danger";
  if (status === "Прибывает") return "info";
  if (status === "На границе" || status === "Таможенный контроль") return "warning";
  return "neutral";
}

export function ShipmentDetailsPanel() {
  const dispatch = useAppDispatch();
  const { selectedShipmentId, shipments } = useAppSelector((state) => state.dashboard);
  const shipment = shipments.find((item) => item.id === selectedShipmentId) ?? null;

  return (
    <Sheet
      onOpenChange={(open) => {
        if (!open) {
          dispatch(selectShipment(null));
        }
      }}
      open={Boolean(shipment)}
    >
      <SheetContent className="overflow-y-auto">
        {shipment ? (
          <>
            <SheetHeader>
              <div className="flex items-center gap-3">
                <Badge variant={getStatusVariant(shipment.status)}>{shipment.status}</Badge>
                <span className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                  Детали отправления
                </span>
              </div>
              <SheetTitle className="mt-4">{shipment.id}</SheetTitle>
              <SheetDescription>
                {shipment.origin} - {shipment.destination}, транспорт{" "}
                {shipment.vehicleNumber}.
              </SheetDescription>
            </SheetHeader>

            <div className="space-y-6 p-6">
              <section className="rounded-[24px] bg-secondary p-5">
                <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                  Прогресс маршрута
                </p>
                <p className="mt-3 font-display text-3xl font-semibold">
                  {shipment.progress}%
                </p>
                <Progress className="mt-4" value={shipment.progress} />
                <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                  <span>{shipment.origin}</span>
                  <span>{shipment.destination}</span>
                </div>
              </section>

              <section className="grid gap-3 sm:grid-cols-2">
                {[
                  { icon: MapPinned, label: "Откуда", value: shipment.origin },
                  { icon: MapPinned, label: "Пункт назначения", value: shipment.destination },
                  { icon: Truck, label: "Номер транспорта", value: shipment.vehicleNumber },
                  { icon: UserRound, label: "Имя водителя", value: shipment.driverName },
                  { icon: Phone, label: "Телефон водителя", value: shipment.driverPhone },
                  { icon: ShieldCheck, label: "Тип груза", value: shipment.cargoType },
                  { icon: Weight, label: "Вес", value: shipment.weight },
                  { icon: Gauge, label: "Ожидаемое прибытие", value: shipment.estimatedArrival },
                ].map((item) => (
                  <div
                    className="rounded-[22px] border border-border bg-white p-4"
                    key={item.label}
                  >
                    <div className="flex items-center gap-2 text-slate-500">
                      <item.icon className="h-4 w-4" />
                      <p className="text-xs font-semibold tracking-[0.18em] uppercase">
                        {item.label}
                      </p>
                    </div>
                    <p className="mt-3 text-sm font-semibold leading-6 text-slate-900">
                      {item.value}
                    </p>
                  </div>
                ))}
              </section>

              <section className="rounded-[24px] border border-border bg-white p-5">
                <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                  Дата создания
                </p>
                <p className="mt-3 text-sm font-semibold text-slate-900">
                  {shipment.createdDate}
                </p>
              </section>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
