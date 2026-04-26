export type OrderStatus = "Shipped" | "Pending" | "Delivered";

export type TrackingStep = {
  label: "Shipped" | "Delivered" | "Returned";
  date: string | null;
  state: "done" | "current" | "idle";
};

export interface Order {
  reference: string;
  leadId: string;
  customer: {
    initials: string;
    name: string;
    phone: string;
    location: string;
  };
  tracking: TrackingStep[];
  status: OrderStatus;
  utm: string;
  action: string;
  productsCount: number;
  fromTo: string;
  trackingStatus: string;
  trackingNumber: string;
  total: { value: string; currency: string; usd: string };
  totalWeight: string;
  shippingFees: string;
  deliveryFees: string;
  createdAt: string;
  lastUpdate: string;
}

export const orders: Order[] = [
  {
    reference: "MAXROC-18690218",
    leadId: "28951824",
    customer: { initials: "C", name: "carballo", phone: "+50766341277", location: "PANAMA, 24 DE DICIEMBRE" },
    tracking: [
      { label: "Shipped", date: "24 Apr 2026", state: "done" },
      { label: "Delivered", date: null, state: "idle" },
      { label: "Returned", date: null, state: "idle" },
    ],
    status: "Shipped",
    utm: "No Utm",
    action: "Default",
    productsCount: 1,
    fromTo: "Panama / Panama",
    trackingStatus: "EN REPARTO",
    trackingNumber: "—",
    total: { value: "60", currency: "PAB", usd: "≈ 60 USD" },
    totalWeight: "1.00",
    shippingFees: "7.99",
    deliveryFees: "0",
    createdAt: "2026-04-24 16:20:51",
    lastUpdate: "2026-04-25",
  },
  {
    reference: "MAXROC-18683766",
    leadId: "28968244",
    customer: { initials: "LA", name: "Luis Asencio", phone: "+50769472870", location: "PANAMA, SANTIAGO" },
    tracking: [
      { label: "Shipped", date: "24 Apr 2026", state: "done" },
      { label: "Delivered", date: null, state: "idle" },
      { label: "Returned", date: null, state: "idle" },
    ],
    status: "Pending",
    utm: "No Utm",
    action: "Default",
    productsCount: 1,
    fromTo: "Panama / Panama",
    trackingStatus: "PREPARADO PARA TRANSPORTADORA",
    trackingNumber: "—",
    total: { value: "40", currency: "PAB", usd: "≈ 40 USD" },
    totalWeight: "0.50",
    shippingFees: "7.99",
    deliveryFees: "0",
    createdAt: "2026-04-24 00:53:32",
    lastUpdate: "2026-04-24",
  },
  {
    reference: "MAXROC-18674410",
    leadId: "28951826",
    customer: { initials: "S", name: "Sanchez", phone: "+50766974510", location: "PANAMA, BETHANIA" },
    tracking: [
      { label: "Shipped", date: "23 Apr 2026", state: "done" },
      { label: "Delivered", date: "24 Apr 2026", state: "done" },
      { label: "Returned", date: null, state: "idle" },
    ],
    status: "Delivered",
    utm: "No Utm",
    action: "Default",
    productsCount: 1,
    fromTo: "Panama / Panama",
    trackingStatus: "ENTREGADO",
    trackingNumber: "—",
    total: { value: "40", currency: "PAB", usd: "≈ 40 USD" },
    totalWeight: "0.50",
    shippingFees: "7.99",
    deliveryFees: "0",
    createdAt: "2026-04-23 00:28:38",
    lastUpdate: "2026-04-25",
  },
  {
    reference: "MAXROC-18674354",
    leadId: "28954986",
    customer: { initials: "DO", name: "Damián Ortega Arrieta", phone: "+50765488768", location: "PANAMA, LA CHORRERA" },
    tracking: [
      { label: "Shipped", date: "24 Apr 2026", state: "done" },
      { label: "Delivered", date: "24 Apr 2026", state: "done" },
      { label: "Returned", date: null, state: "idle" },
    ],
    status: "Delivered",
    utm: "No Utm",
    action: "Default",
    productsCount: 1,
    fromTo: "Panama / Panama",
    trackingStatus: "ENTREGADO",
    trackingNumber: "—",
    total: { value: "60", currency: "PAB", usd: "≈ 60 USD" },
    totalWeight: "1.00",
    shippingFees: "7.99",
    deliveryFees: "0",
    createdAt: "2026-04-22 23:38:58",
    lastUpdate: "2026-04-24",
  },
  {
    reference: "MAXROC-18674334",
    leadId: "28954206",
    customer: { initials: "A", name: "Aparicio", phone: "+50764187272", location: "PANAMA, QUEBRAVALO" },
    tracking: [
      { label: "Shipped", date: "24 Apr 2026", state: "done" },
      { label: "Delivered", date: null, state: "idle" },
      { label: "Returned", date: null, state: "idle" },
    ],
    status: "Pending",
    utm: "No Utm",
    action: "Default",
    productsCount: 1,
    fromTo: "Panama / Panama",
    trackingStatus: "ASIGNADO",
    trackingNumber: "—",
    total: { value: "80", currency: "PAB", usd: "≈ 80 USD" },
    totalWeight: "1.50",
    shippingFees: "7.99",
    deliveryFees: "0",
    createdAt: "2026-04-22 23:29:48",
    lastUpdate: "2026-04-24",
  },
  {
    reference: "MAXROC-18673142",
    leadId: "28952094",
    customer: { initials: "C", name: "Cristian", phone: "+50765159761", location: "PANAMA, LAS CUMBRES" },
    tracking: [
      { label: "Shipped", date: "23 Apr 2026", state: "done" },
      { label: "Delivered", date: null, state: "idle" },
      { label: "Returned", date: null, state: "idle" },
    ],
    status: "Shipped",
    utm: "No Utm",
    action: "Default",
    productsCount: 1,
    fromTo: "Panama / Panama",
    trackingStatus: "NOVEDAD",
    trackingNumber: "—",
    total: { value: "40", currency: "PAB", usd: "≈ 40 USD" },
    totalWeight: "0.50",
    shippingFees: "7.99",
    deliveryFees: "0",
    createdAt: "2026-04-22 20:36:01",
    lastUpdate: "2026-04-24",
  },
  {
    reference: "MAXROC-18671832",
    leadId: "28951386",
    customer: { initials: "JB", name: "John Brayan", phone: "+50765472979", location: "PANAMA, ARRAIJAN" },
    tracking: [
      { label: "Shipped", date: "23 Apr 2026", state: "done" },
      { label: "Delivered", date: null, state: "idle" },
      { label: "Returned", date: null, state: "idle" },
    ],
    status: "Shipped",
    utm: "No Utm",
    action: "Default",
    productsCount: 1,
    fromTo: "Panama / Panama",
    trackingStatus: "NOVEDAD",
    trackingNumber: "—",
    total: { value: "40", currency: "PAB", usd: "≈ 40 USD" },
    totalWeight: "0.50",
    shippingFees: "7.99",
    deliveryFees: "0",
    createdAt: "2026-04-22 17:58:18",
    lastUpdate: "2026-04-24",
  },
  {
    reference: "MAXROC-18670504",
    leadId: "28949470",
    customer: { initials: "AR", name: "Abraham Rivera", phone: "+50765711607", location: "PANAMA, BARRIO COLON" },
    tracking: [
      { label: "Shipped", date: "23 Apr 2026", state: "done" },
      { label: "Delivered", date: "23 Apr 2026", state: "done" },
      { label: "Returned", date: null, state: "idle" },
    ],
    status: "Delivered",
    utm: "No Utm",
    action: "Default",
    productsCount: 1,
    fromTo: "Panama / Panama",
    trackingStatus: "ENTREGADO",
    trackingNumber: "—",
    total: { value: "40", currency: "PAB", usd: "≈ 40 USD" },
    totalWeight: "0.50",
    shippingFees: "7.99",
    deliveryFees: "0",
    createdAt: "2026-04-22 15:34:20",
    lastUpdate: "2026-04-24",
  },
  {
    reference: "MAXROC-18669832",
    leadId: "28943276",
    customer: { initials: "L", name: "LICETH", phone: "+50762826380", location: "PANAMA, SAN FRANCISCO" },
    tracking: [
      { label: "Shipped", date: "23 Apr 2026", state: "done" },
      { label: "Delivered", date: null, state: "idle" },
      { label: "Returned", date: null, state: "idle" },
    ],
    status: "Shipped",
    utm: "No Utm",
    action: "Default",
    productsCount: 1,
    fromTo: "Panama / Panama",
    trackingStatus: "NOVEDAD",
    trackingNumber: "—",
    total: { value: "40", currency: "PAB", usd: "≈ 40 USD" },
    totalWeight: "0.50",
    shippingFees: "7.99",
    deliveryFees: "0",
    createdAt: "2026-04-22 14:31:58",
    lastUpdate: "2026-04-24",
  },
  {
    reference: "MAXROC-18669600",
    leadId: "28948730",
    customer: { initials: "C", name: "caballero", phone: "+50769652519", location: "PANAMA, DAVID" },
    tracking: [
      { label: "Shipped", date: "24 Apr 2026", state: "done" },
      { label: "Delivered", date: null, state: "idle" },
      { label: "Returned", date: null, state: "idle" },
    ],
    status: "Pending",
    utm: "No Utm",
    action: "Default",
    productsCount: 1,
    fromTo: "Panama / Panama",
    trackingStatus: "ASIGNADO",
    trackingNumber: "—",
    total: { value: "40", currency: "PAB", usd: "≈ 40 USD" },
    totalWeight: "0.50",
    shippingFees: "7.99",
    deliveryFees: "0",
    createdAt: "2026-04-22 14:10:40",
    lastUpdate: "2026-04-24",
  },
];