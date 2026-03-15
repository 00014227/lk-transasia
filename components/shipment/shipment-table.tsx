"use client";

import { selectShipment } from "@/store/features/dashboard-slice";
import { useAppDispatch, useAppSelector } from "@/store";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function getStatusVariant(status: string) {
  if (status === "Доставлен") return "success";
  if (status === "Задерживается") return "danger";
  if (status === "Прибывает") return "info";
  if (status === "На границе" || status === "Таможенный контроль") return "warning";
  return "neutral";
}

export function ShipmentTable() {
  const dispatch = useAppDispatch();
  const { shipments, selectedShipmentId } = useAppSelector((state) => state.dashboard);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left">
        <thead className="border-y border-border bg-slate-50/80 text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase">
          <tr>
            {[
              "ID отправления",
              "Откуда",
              "Куда",
              "Статус",
              "Транспорт",
              "Прибытие",
              "Дата создания",
            ].map((column) => (
              <th className="px-6 py-4" key={column}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shipments.map((shipment) => (
            <tr
              key={shipment.id}
              className={cn(
                "cursor-pointer border-b border-border/80 bg-white transition hover:bg-secondary/45",
                shipment.id === selectedShipmentId && "bg-secondary/55",
              )}
              onClick={() => dispatch(selectShipment(shipment.id))}
            >
              <td className="px-6 py-5 font-semibold text-slate-900">{shipment.id}</td>
              <td className="px-6 py-5 text-sm text-slate-700">{shipment.origin}</td>
              <td className="px-6 py-5 text-sm text-slate-700">{shipment.destination}</td>
              <td className="px-6 py-5">
                <Badge variant={getStatusVariant(shipment.status)}>{shipment.status}</Badge>
              </td>
              <td className="px-6 py-5 text-sm text-slate-700">{shipment.vehicleNumber}</td>
              <td className="px-6 py-5 text-sm text-slate-700">
                {shipment.estimatedArrival}
              </td>
              <td className="px-6 py-5 text-sm text-slate-700">{shipment.createdDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
