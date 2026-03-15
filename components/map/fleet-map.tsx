"use client";

import { useMemo } from "react";
import L from "leaflet";
import { Truck } from "lucide-react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { renderToStaticMarkup } from "react-dom/server";
import { useAppSelector } from "@/store";

const center: [number, number] = [42.4, 71.3];

function getMarkerVariant(status: string) {
  if (status === "Задерживается" || status === "Таможенный контроль") {
    return "vehicle-marker--delayed";
  }

  if (status === "Прибывает") {
    return "vehicle-marker--arriving";
  }

  return "vehicle-marker--moving";
}

export default function FleetMap() {
  const { vehicles, shipments } = useAppSelector((state) => state.dashboard);

  const markers = useMemo(
    () =>
      vehicles.map((vehicle) => {
        const shipment = shipments.find((item) => item.id === vehicle.shipmentId);
        const iconMarkup = renderToStaticMarkup(<Truck className="h-5 w-5" />);
        const icon = L.divIcon({
          className: "",
          html: `<div class="vehicle-marker ${getMarkerVariant(vehicle.status)}" style="transform: rotate(${vehicle.heading}deg)">${iconMarkup}</div>`,
          iconSize: [42, 42],
          iconAnchor: [21, 21],
          popupAnchor: [0, -18],
        });

        return { vehicle, shipment, icon };
      }),
    [shipments, vehicles],
  );

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_320px]">
      <div className="h-[540px] overflow-hidden rounded-[28px]">
        <MapContainer center={center} zoom={5} scrollWheelZoom className="h-full w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {markers.map(({ vehicle, shipment, icon }) => (
            <HoverMarker
              key={vehicle.id}
              eta={vehicle.eta}
              driverName={vehicle.driverName}
              icon={icon}
              position={vehicle.position}
              shipmentId={shipment?.id ?? vehicle.shipmentId}
              status={vehicle.status}
              vehicleNumber={vehicle.vehicleNumber}
            />
          ))}
        </MapContainer>
      </div>

      <div className="grid gap-4">
        <div className="rounded-[28px] border border-border bg-secondary/70 p-5">
          <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Покрытие
          </p>
          <h3 className="mt-3 font-display text-2xl font-semibold">Карта маршрутов по Центральной Азии</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Позиции транспорта замоканы для MVP и позже могут быть заменены
            живыми координатами из сервиса TA GPS tracking.
          </p>
        </div>
        <div className="rounded-[28px] border border-border bg-white p-5">
          <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Обозначения
          </p>
          <div className="mt-4 space-y-3">
            {[
              { label: "В пути", className: "vehicle-marker--moving" },
              { label: "Задержка или таможня", className: "vehicle-marker--delayed" },
              { label: "Прибывает", className: "vehicle-marker--arriving" },
            ].map((item) => (
              <div className="flex items-center gap-3" key={item.label}>
                <div className={`vehicle-marker ${item.className} relative h-10 w-10`}>
                  <Truck className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-slate-700">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HoverMarker({
  position,
  icon,
  shipmentId,
  vehicleNumber,
  driverName,
  status,
  eta,
}: {
  position: [number, number];
  icon: L.DivIcon;
  shipmentId: string;
  vehicleNumber: string;
  driverName: string;
  status: string;
  eta: string;
}) {
  return (
    <Marker
      eventHandlers={{
        mouseover: (event) => event.target.openPopup(),
        mouseout: (event) => event.target.closePopup(),
      }}
      icon={icon}
      position={position}
    >
      <Popup closeButton={false}>
        <div className="marker-popup">
          <dl>
            <dt>Отправление</dt>
            <dd>{shipmentId}</dd>
            <dt>Транспорт</dt>
            <dd>{vehicleNumber}</dd>
            <dt>Водитель</dt>
            <dd>{driverName}</dd>
            <dt>Статус</dt>
            <dd>{status}</dd>
            <dt>ETA</dt>
            <dd>{eta}</dd>
          </dl>
        </div>
      </Popup>
    </Marker>
  );
}
