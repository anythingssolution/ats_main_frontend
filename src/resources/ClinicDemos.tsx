import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Download,
  FileText,
  Hospital,
  LockKeyhole,
  Printer,
  ReceiptText,
  Stethoscope,
  Ticket,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import {
  availability,
  layout,
  minutesByType,
  registerCsv,
  visits,
  visitKeys,
  type Visit,
} from './clinicModel';
import { clinicPlans } from '../data/catalog';

const icons = { follow: CalendarDays, first: UserRound, acute: Stethoscope, chronic: Clock3 };
function Banner({ icon: Icon, title, hint }: { icon: LucideIcon; title: string; hint: string }) {
  return (
    <div className="opd-banner">
      <Icon aria-hidden />
      <div>
        <strong>{title}</strong>
        <span>{hint}</span>
      </div>
    </div>
  );
}
function Print() {
  return (
    <button onClick={() => window.print()}>
      <Printer /> Print / PDF
    </button>
  );
}
const sessions = ['Main · 17:00', 'Main · 18:00', 'West · 10:00'];
const sessionTimes = [
  ['17:00', '18:00'],
  ['18:00', '19:00'],
  ['10:00', '11:00'],
];
const demoBookings = [
  [1, 3],
  [2, 5],
  [1, 2, 4],
];
export function TokenDemo() {
  const [session, setSession] = useState(0),
    [type, choose] = useState<Visit>('follow'),
    [selected, select] = useState<number | null>(null);
  const [bookings, setBookings] = useState(demoBookings);
  const [slip, issue] = useState(false);
  const [start, end] = sessionTimes[session];
  const rows = layout(start, end);
  const status = (r: (typeof rows)[number]) => availability(r, type, bookings[session]);
  const available = rows.filter((r) => status(r) === 'Available');
  const active = rows.find((r) => r.number === selected);
  function clear() {
    select(null);
    issue(false);
  }
  return (
    <div className="opd">
      <Banner
        icon={Ticket}
        title="Choose an OPD token"
        hint="Sample day · Koi real appointment book nahi hogi."
      />
      <div className="opd-options">
        <label>
          Branch & session
          <select
            value={session}
            onChange={(e) => {
              setSession(+e.target.value);
              clear();
            }}
          >
            {sessions.map((name, i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Visit type
          <select
            value={type}
            onChange={(e) => {
              choose(e.target.value as Visit);
              clear();
            }}
          >
            {visitKeys.map((key) => (
              <option key={key} value={key}>
                {visits[key].label} · {visits[key].minutes} min
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="opd-note" role="status">
        {available.length ? (
          <>
            <b>{available.length} available</b> · {visits[type].label} ka token chunein
          </>
        ) : (
          <>No {visits[type].label} token left. Try another session.</>
        )}
      </div>
      <div className="opd-grid">
        {rows.map((r) => {
          const state = status(r),
            picked = selected === r.number && !slip;
          return (
            <button
              key={r.number}
              data-type={r.type}
              data-state={state}
              disabled={state !== 'Available'}
              aria-pressed={picked}
              onClick={() => {
                select(r.number);
                issue(false);
              }}
            >
              <b>
                #{r.number} {picked ? <Check /> : state === 'Reserved' ? <LockKeyhole /> : null}
              </b>
              <span>{visits[r.type].label}</span>
              <time>{r.time}</time>
              <em>{picked ? 'Selected' : state}</em>
            </button>
          );
        })}
      </div>
      <div className="opd-key">Booked = pehle se liya hua · Reserved = doosre visit type ke liye</div>
      {active && (
        <div className="opd-slip" role="status">
          <div className={slip ? 'res-print' : ''}>
            <small>{slip ? 'Sample OPD slip · Demo only' : 'Your selection'}</small>
            <strong>
              #{active.number} · {active.time}
            </strong>
            <div>
              {sessions[session].split(' · ')[0]} branch · {visits[active.type].name}
            </div>
            <span>Estimated start · {active.minutes} min</span>
          </div>
          {slip ? (
            <div className="res-actions">
              <Print />
              <button onClick={clear}>Next patient</button>
            </div>
          ) : (
            <button
              onClick={() => {
                if (status(active) !== 'Available') return;
                setBookings(bookings.map((list, i) => (i === session ? [...list, active.number] : list)));
                issue(true);
              }}
            >
              Confirm sample token <ArrowRight />
            </button>
          )}
        </div>
      )}
      <div className="opd-key">Sample timings only. Reset or refresh clears your selections.</div>
    </div>
  );
}
export function RegisterDemo() {
  const [start, from] = useState('17:00'),
    [end, to] = useState('20:00');
  const [durations, set] = useState(minutesByType);
  const rows = layout(start, end, durations);
  const total = rows.reduce((n, r) => n + r.minutes, 0);
  return (
    <div className="opd">
      <Banner
        icon={CalendarDays}
        title="Plan a clinic session"
        hint="Visit ka time badlein aur dekhein kitne tokens fit hote hain."
      />
      <div className="opd-options">
        <label>
          Session start
          <input type="time" value={start} onChange={(e) => from(e.target.value)} />
        </label>
        <label>
          Session end
          <input type="time" value={end} onChange={(e) => to(e.target.value)} />
        </label>
      </div>
      <div className="opd-options">
        {visitKeys.map((k) => {
          const Icon = icons[k];
          return (
            <label key={k} data-type={k}>
              <span>
                <Icon />
                {visits[k].label} · min
              </span>
              <input
                type="number"
                min="1"
                max="180"
                inputMode="numeric"
                value={durations[k] || ''}
                onChange={(e) => set({ ...durations, [k]: +e.target.value })}
              />
            </label>
          );
        })}
      </div>
      {rows.length ? (
        <>
          <div className="opd-note" role="status">
            <b>{rows.length} tokens</b> · {total} minutes planned
          </div>
          <div className="opd-bar">
            {rows.map((r) => (
              <span
                key={r.number}
                data-type={r.type}
                style={{ flex: r.minutes }}
                title={visits[r.type].label + ' ' + r.time}
              />
            ))}
          </div>
          <div className="opd-counts">
            {visitKeys.map((k) => (
              <span key={k} data-type={k}>
                {visits[k].label} <b>{rows.filter((r) => r.type === k).length}</b>
              </span>
            ))}
          </div>
          <div className="opd-key">
            Sample rule · 4 follow-ups → 1 first visit → 1 acute. Repeat in order and keep room for one
            chronic discussion at the end if it fits. Your clinic can use a different layout.
          </div>
          <div className="res-actions">
            <a
              download="clinic-register.csv"
              href={'data:text/csv;charset=utf-8,' + encodeURIComponent(registerCsv(rows))}
            >
              <Download />
              Download CSV
            </a>
            <Print />
          </div>
          <div className="res-table res-print">
            <b>
              Sample register · {start} – {end}
            </b>
            <table>
              <thead>
                <tr>
                  <th>Token</th>
                  <th>Est.</th>
                  <th>Visit</th>
                  <th>Min</th>
                  <th>Patient ID</th>
                  <th>Approval</th>
                  <th>Check-in</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.number}>
                    <td>#{r.number}</td>
                    <td>{r.time}</td>
                    <td data-type={r.type}>{visits[r.type].label}</td>
                    <td>{r.minutes}</td>
                    <td />
                    <td />
                    <td />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div role="alert">
          Choose a same-day session that fits a visit. Enter 1–180 whole minutes for each type.
        </div>
      )}
    </div>
  );
}
const family = [
  {
    name: 'Asha',
    role: 'Self',
    visits: [
      ['05 May', 'Follow-up', '₹100'],
      ['12 April', 'First visit', '₹200'],
    ],
  },
  { name: 'Neha', role: 'Daughter', visits: [['08 May', 'First visit', '₹200']] },
];
function History({ portal = false }: { portal?: boolean }) {
  const [branch, change] = useState(0),
    [person, pick] = useState(0),
    [term, search] = useState('4321');
  const found = ['4321', 'PAT_101', 'Asha'].some((s) => s.toLowerCase().includes(term.trim().toLowerCase()));
  const rows = branch === 0 ? family[person].visits : person === 0 ? [['10 May', 'First visit', '₹200']] : [];
  return (
    <>
      <Banner
        icon={Users}
        title={portal ? 'One login · Two clinics' : 'One mobile · Two people'}
        hint={
          portal
            ? 'Clinic badal kar visit aur bill dekhein.'
            : 'Self ya family member chunein. Dono ki visits alag hain.'
        }
      />
      {portal ? (
        <div className="opd-options">
          {['Lake Clinic', 'Park Clinic'].map((name, i) => (
            <button key={name} aria-pressed={branch === i} onClick={() => change(i)}>
              <Hospital />
              {name}
            </button>
          ))}
        </div>
      ) : (
        <label>
          Sample search · Asha, PAT_101 or 4321
          <input value={term} autoComplete="off" onChange={(e) => search(e.target.value)} />
        </label>
      )}
      {found ? (
        <>
          <div className="opd-note">
            <b>PAT_101</b> · Asha’s account · •••• 4321
          </div>
          <div className="opd-options">
            {family.map((p, i) => (
              <button key={p.role} aria-pressed={person === i} onClick={() => pick(i)}>
                {i ? <Users /> : <UserRound />}
                {p.name} · {p.role}
              </button>
            ))}
          </div>
          <div role="status" className="opd-paper">
            <b>
              {family[person].name} · {rows.length} {rows.length === 1 ? 'visit' : 'visits'}
            </b>
            {rows.length ? (
              rows.map(([date, kind, fee]) => (
                <div className="opd-line" key={date}>
                  <FileText />
                  <span>
                    {date} · {kind}
                    <br />
                    Prescription · Receipt
                  </span>
                  <b>{fee}</b>
                </div>
              ))
            ) : (
              <p>No visits for this person at Park Clinic. Try Lake Clinic.</p>
            )}
          </div>
        </>
      ) : (
        <div role="status">Try the sample ID PAT_101.</div>
      )}
    </>
  );
}
function Payment({ reception = false }: { reception?: boolean }) {
  const [discount, set] = useState(20),
    [online, mode] = useState(false),
    [stage, advance] = useState(0);
  const net = visits.first.fee - discount;
  const cash = 400 + (stage && !online ? net : 0);
  const digital = 300 + (stage && online ? net : 0);
  return (
    <>
      <Banner
        icon={Wallet}
        title={reception ? 'Reception · Token #5' : 'Consultation collection'}
        hint={
          reception
            ? 'Approval aur check-in alag steps hain.'
            : 'Pehle se ₹700 mile hain. Payment approve karke total dekhein.'
        }
      />
      <div className="opd-options">
        {['Cash', 'Online'].map((m, i) => (
          <button key={m} disabled={stage > 0} aria-pressed={online === !!i} onClick={() => mode(!!i)}>
            {m}
          </button>
        ))}
      </div>
      <label>
        Sample discount · ₹{discount}
        <input
          type="range"
          min={0}
          max={100}
          step={10}
          value={discount}
          disabled={stage > 0}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <div className="opd-paper" role="status">
        <div className="opd-line">
          <ReceiptText />
          First consultation <b>₹{visits.first.fee}</b>
        </div>
        <div className="opd-line">
          Discount <b>− ₹{discount}</b>
        </div>
        <div className="opd-line">
          {online ? 'Online' : 'Cash'} · {stage ? 'Collected' : 'Payable'}
          <b>₹{net}</b>
        </div>
        <div className="opd-note">
          {['Pending approval', 'Approved · Awaiting check-in', 'Checked in · Waiting for doctor'][stage]}
        </div>
      </div>
      <button onClick={() => advance((stage + 1) % (reception ? 3 : 2))}>
        {['Approve & collect · Demo', reception ? 'Patient arrived · Check in' : 'Replay', 'Replay'][stage]}{' '}
        <ArrowRight />
      </button>
      {!reception && (
        <div className="opd-paper" role="status">
          <div className="opd-line">
            Today’s collection <b>₹{cash + digital}</b>
          </div>
          <div className="opd-bar" aria-hidden="true">
            <span data-type="follow" style={{ flex: cash }} />
            <span data-type="first" style={{ flex: digital }} />
          </div>
          <div className="opd-counts">
            <span data-type="follow">Cash ₹{cash}</span>
            <span data-type="first">Online ₹{digital}</span>
          </div>
        </div>
      )}
    </>
  );
}
function Returns() {
  const [checked, mark] = useState([true, false, false]);
  return (
    <>
      <Banner
        icon={CalendarDays}
        title="Who returned today?"
        hint="Due list aur actual check-in ko milayein. Tap a row to simulate arrival."
      />
      <div className="opd-note" role="status">
        <b>3 due</b> · {checked.filter(Boolean).length} arrived · {checked.filter((v) => !v).length} pending
      </div>
      {checked.map((ok, i) => (
        <button
          key={i}
          className="opd-line"
          aria-pressed={ok}
          onClick={() => mark(checked.map((v, j) => (i === j ? !v : v)))}
        >
          <UserRound />
          {['Asha', 'Ravi', 'Simran'][i]}
          <b>{ok ? '✓ Arrived' : 'Pending'}</b>
        </button>
      ))}
      <div className="opd-key">
        Illustration of matching records. The due report alone does not confirm attendance.
      </div>
    </>
  );
}
function Plans() {
  const [pro, pick] = useState(false);
  const plan = clinicPlans[+pro];
  return (
    <>
      <Banner icon={Hospital} title="Which plan fits?" hint="Select the work your team needs to do." />
      <div className="opd-options">
        <button aria-pressed={!pro} onClick={() => pick(false)}>
          Single branch OPD
        </button>
        <button aria-pressed={pro} onClick={() => pick(true)}>
          Separate dispensary
        </button>
      </div>
      <div className="opd-paper" role="status">
        <div className="opd-line">
          {plan.name}
          <b>₹{plan.price.toLocaleString('en-IN')} / month</b>
        </div>
        {plan.features.map((feature) => (
          <div className="opd-line" key={feature}>
            <Check />
            {feature}
          </div>
        ))}
      </div>
    </>
  );
}
function Steps({ rx }: { rx: boolean }) {
  const [i, go] = useState(0);
  const steps = rx
    ? [
        ['Visit', 'Neha · 08 May · First consultation', 'Confirm the person before opening consultation.'],
        ['Editor', 'Quick formula → prescription items', 'Review each generated entry and its instructions.'],
        [
          'Preview',
          'Neha · 08 May · Prescription',
          'Check the selected patient, branch and final print layout.',
        ],
      ]
    : [
        ['Owner', 'Clinic Settings → Staff → Add Staff', 'Assign a role and branch access.'],
        ['Reception', 'PAT_101 → Neha → Token #5', 'Find the right family member before booking.'],
        [
          'Doctor',
          'Queue → Consultation → Prescription',
          'Open the visit from the queue and save the prescription.',
        ],
      ];
  return (
    <>
      <Banner
        icon={rx ? FileText : Stethoscope}
        title={rx ? 'From visit to prescription' : 'A paperless shift'}
        hint="Tap a step to see what changes."
      />
      <div className="opd-tabs">
        {steps.map(([name], idx) => (
          <button key={name} aria-pressed={i === idx} onClick={() => go(idx)}>
            {idx + 1} · {name}
          </button>
        ))}
      </div>
      <div className="opd-paper" role="status">
        <strong>{steps[i][1]}</strong>
        <p>{steps[i][2]}</p>
      </div>
    </>
  );
}
export function ClinicVisual({ slug }: { slug: string }) {
  return (
    <section className="res-panel opd">
      <small>ATS Clinic · Interactive example · Sample data</small>
      {slug === 'clinic-patient-record-management' ? (
        <History />
      ) : slug === 'clinic-patient-portal' ? (
        <History portal />
      ) : slug === 'clinic-follow-up-register' ? (
        <Returns />
      ) : slug === 'best-software-for-small-clinics' ? (
        <Plans />
      ) : slug === 'clinic-daily-collection' || slug === 'clinic-reception-staff' ? (
        <Payment reception={slug === 'clinic-reception-staff'} />
      ) : (
        <Steps rx={slug === 'digital-prescription-software'} />
      )}
    </section>
  );
}
