export type LeadStatus = "No Reply" | "Confirmed" | "Wrong";

export interface Lead {
  id: number;
  calls: number;
  productsCount: number;
  phone: string;
  utm: string;
  status: LeadStatus;
  callAt: string | null;
  createdAt: string;
}

export const leads: Lead[] = [
  { id: 28993300, calls: 1, productsCount: 1, phone: "+50762144235", utm: "No Utm", status: "No Reply", callAt: null, createdAt: "2026-04-25 17:01:30" },
  { id: 28992946, calls: 2, productsCount: 1, phone: "+50767303781", utm: "No Utm", status: "No Reply", callAt: null, createdAt: "2026-04-25 16:33:06" },
  { id: 28992682, calls: 2, productsCount: 1, phone: "+50764128520", utm: "No Utm", status: "No Reply", callAt: null, createdAt: "2026-04-25 16:08:39" },
  { id: 28992550, calls: 2, productsCount: 1, phone: "+50766724880", utm: "No Utm", status: "No Reply", callAt: null, createdAt: "2026-04-25 15:58:39" },
  { id: 28985488, calls: 5, productsCount: 1, phone: "+50767945912", utm: "No Utm", status: "No Reply", callAt: null, createdAt: "2026-04-25 06:07:51" },
  { id: 28968244, calls: 2, productsCount: 1, phone: "+50769472870", utm: "No Utm", status: "Confirmed", callAt: null, createdAt: "2026-04-23 22:49:07" },
  { id: 28954986, calls: 1, productsCount: 1, phone: "+50765488768", utm: "No Utm", status: "Confirmed", callAt: null, createdAt: "2026-04-22 23:33:51" },
  { id: 28954206, calls: 2, productsCount: 1, phone: "+50764187272", utm: "No Utm", status: "Confirmed", callAt: null, createdAt: "2026-04-22 22:03:27" },
  { id: 28952094, calls: 1, productsCount: 1, phone: "+50765159761", utm: "No Utm", status: "Confirmed", callAt: null, createdAt: "2026-04-22 19:07:44" },
  { id: 28951924, calls: 2, productsCount: 1, phone: "+50765563413", utm: "No Utm", status: "Wrong", callAt: null, createdAt: "2026-04-22 18:51:01" },
];