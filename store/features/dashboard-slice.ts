"use client";

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { DashboardTab } from "@/lib/types";
import { shipments } from "@/mock-data/shipments";
import { vehicles } from "@/mock-data/vehicles";

interface DashboardState {
  activeTab: DashboardTab;
  selectedShipmentId: string | null;
  shipments: typeof shipments;
  vehicles: typeof vehicles;
}

const initialState: DashboardState = {
  activeTab: "map",
  selectedShipmentId: null,
  shipments,
  vehicles,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setActiveTab(state, action: PayloadAction<DashboardTab>) {
      state.activeTab = action.payload;
    },
    selectShipment(state, action: PayloadAction<string | null>) {
      state.selectedShipmentId = action.payload;
    },
  },
});

export const { setActiveTab, selectShipment } = dashboardSlice.actions;
export const dashboardReducer = dashboardSlice.reducer;
