import React, { useState } from 'react';

export function IndustryDemo({ slug }: { slug: string }) {
  const batch = slug === 'manufacturing-erp-raipur';
  if (!batch && slug !== 'distributor-management-software-raipur') return null;
  return <Balance key={slug} batch={batch} />;
}

function Balance({ batch }: { batch: boolean }) {
  const total = batch ? 100 : 40;
  const initial = batch ? 92 : 32;
  const [amount, setAmount] = useState(initial);
  const [scrap, setScrap] = useState(batch ? 5 : 0);
  const open = total - amount - scrap;
  return <section className="mt-5 rounded-xl bg-white p-6 text-black">
    <h2 className="text-xl font-semibold">{batch ? 'Try a 100 kg batch' : 'Try a 40-carton order'}</h2>
    <label className="mt-4 block">{batch ? 'Finished goods' : 'Dispatched'} · {amount} {batch ? 'kg' : 'cartons'}
      <input className="block h-10 w-full accent-teal-700" type="range" min={0} max={total - scrap}
        value={amount} onChange={e => setAmount(e.target.valueAsNumber)} />
    </label>
    {batch && <label className="block">Recovered scrap · {scrap} kg
      <input className="block h-10 w-full accent-slate-600" type="range" min={0} max={total - amount}
        value={scrap} onChange={e => setScrap(e.target.valueAsNumber)} />
    </label>}
    <div aria-hidden className="my-3 flex h-4 overflow-hidden rounded-full bg-amber-300">
      <div className="bg-teal-700" style={{ width: amount / total * 100 + '%' }} />
      <div className="bg-slate-600" style={{ width: scrap / total * 100 + '%' }} />
    </div>
    <div className="flex flex-wrap items-center gap-4">
      <output className="mr-auto font-semibold">{batch ? open + ' kg to explain' : open + ' cartons pending'}</output>
      {!!open && !batch && <button className="min-h-11 cursor-pointer underline" onClick={() => setAmount(total)}>Dispatch remaining {open}</button>}
      <button className="min-h-11 cursor-pointer underline" onClick={() => { setAmount(initial); setScrap(batch ? 5 : 0); }}>Reset example</button>
    </div>
  </section>;
}
