import { useOutletContext } from "react-router-dom";
/** Actions the dashboard layout hands down to every dashboard page. */
export type DashboardActions = {
  openAddMedicine: () => void;
  openRequest: () => void;
};

export const useDashboardActions = () => useOutletContext<DashboardActions>();
