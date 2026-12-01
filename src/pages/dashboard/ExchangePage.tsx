import PageHeader from "../../components/ui/PageHeader";
import ExchangeTab from "../../features/exchange/ExchangeTab";

export default function ExchangePage() {
  return (
    <div className="animate-fade-up space-y-6">
      <PageHeader title="Exchange" description="Review and respond to server-generated exchange requests." />
      <ExchangeTab />
    </div>
  );
}
