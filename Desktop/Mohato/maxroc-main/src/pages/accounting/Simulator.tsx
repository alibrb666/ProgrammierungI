import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";

const Simulator = () => {
  return (
    <div className="container py-6 space-y-4">
      <PageBreadcrumb parent="Accounting" child="COD Simulator" />
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <iframe
          src="/simulator.html"
          title="COD Profit Simulator"
          className="h-[calc(100vh-220px)] w-full"
        />
      </div>
    </div>
  );
};

export default Simulator;
