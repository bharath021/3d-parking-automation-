import AppShell from "../shell/AppShell";
import { cars } from "../data/cars";
export default function WaitingPayment(){
  const list = cars.filter(c => c.status === "PAYMENT");
  return <List title="Waiting for Payment" list={list} />;
}
function List({title, list}){
  return (
    <AppShell>
      <h2 className="text-lg font-semibold mb-3">{title}</h2>
      {list.length===0? <div className="text-cyan-300/80">No items</div>:
        <ul className="space-y-2">{list.map(c=><li key={c.id} className="p-3 rounded-lg bg-[#0c1628] border border-cyan-400/30">{c.id} • {c.make} {c.model} • {c.plate}</li>)}</ul>}
    </AppShell>
  );
}