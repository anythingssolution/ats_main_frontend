import { TokenDemo, RegisterDemo } from './ClinicDemos';
import React, { useState } from 'react';
import { Copy, Download, Printer, RotateCcw } from 'lucide-react';
import {
  calculators,
  guideExamples,
  calculation,
  inr,
  paise,
  slots,
  type Calculator as CalculatorSpec,
  type CalcKey,
} from './calculations';
import type { Tool } from './topics';

function Print({ label = 'Print / Save PDF' }: { label?: string }) {
  return (
    <button onClick={() => window.print()}>
      <Printer />
      {label}
    </button>
  );
}
const budgets = {
  'website-cost-calculator': [
    ['Five-page site', [2, 2000, 5, 500, 8000, 2500]],
    ['Product catalogue', [3, 2000, 12, 500, 14000, 2500]],
    ['Catalogue with checkout', [5, 2000, 15, 500, 26000, 2500]],
  ],
  'app-cost-calculator': [
    ['Android pilot', [6, 1, 5, 1, 3, 3000]],
    ['Android + iOS', [6, 1, 5, 2, 3, 3000]],
    ['Two platforms with admin tools', [10, 1, 10, 2, 3, 3000]],
  ],
} as const;

function Calculator({ id, guide }: { id: CalcKey; guide?: string }) {
  const spec: CalculatorSpec = calculators[id];
  const example = guide && guideExamples[guide];
  const [values, set] = useState(() =>
    example && example.tool === id
      ? example.values.map(String)
      : spec.fields.map((field) => String(field[1])),
  );
  const result = calculation(id, values);
  const samples = id === 'website-cost-calculator' || id === 'app-cost-calculator' ? budgets[id] : null;
  return (
    <>
      {id.includes('cost') && (
        <b>Illustrative inputs only. Enter your own rates. This is not an ATS quote.</b>
      )}
      {samples && <fieldset>
        <legend>Load a sample budget · replaces the numbers below</legend>
        <div className="flex flex-wrap gap-2">
          {samples.map(([name, inputs]) => <button key={name} type="button"
            aria-pressed={inputs.every((n, i) => String(n) === values[i])}
            onClick={() => set(inputs.map(String))}>{name}</button>)}
        </div>
      </fieldset>}
      <div className="res-fields">
        {spec.fields.map(([label, , max, step = 1], i) => (
          <label key={label}>
            {label}
            <input
              type="number"
              min="0"
              max={max ?? 10000000}
              step={step}
              inputMode={step === 1 ? 'numeric' : 'decimal'}
              value={values[i]}
              onChange={(e) => set(values.map((v, j) => (i === j ? e.target.value : v)))}
            />
          </label>
        ))}
      </div>
      <div className="res-total" role="status">
        {typeof result === 'string'
          ? result
          : result.map(([name, value]) => (
              <div key={name}>
                <span>{name}</span>
                <strong>{value}</strong>
              </div>
            ))}
      </div>
      <p>{spec.hint}</p>
    </>
  );
}
function Tokens() {
  const [prefix, setPrefix] = useState('OPD');
  const [start, setStart] = useState('1');
  const [issued, issue] = useState(0);
  const valid = Number.isInteger(+start) && +start > 0 && +start <= 999999 && prefix.trim();
  return (
    <>
      <div className="res-fields">
        <label>
          Shift prefix
          <input
            disabled={!!issued}
            value={prefix}
            maxLength={12}
            onChange={(e) => setPrefix(e.target.value)}
          />
        </label>
        <label>
          First number
          <input
            type="number"
            min="1"
            max="999999"
            disabled={!!issued}
            value={start}
            onChange={(e) => setStart(e.target.value)}
          />
        </label>
      </div>
      <div className="res-ticket res-print" role="status">
        <small>{issued ? 'OPD · Current token' : 'Next token preview'}</small>
        <strong>
          {valid
            ? prefix.trim() + '-' + String(+start + Math.max(0, issued - 1)).padStart(3, '0')
            : 'Check prefix and number'}
        </strong>
      </div>
      <div className="res-actions">
        <button disabled={!valid} onClick={() => issue((n) => n + 1)}>
          {issued ? 'Issue next token' : 'Issue first token'}
        </button>
        {issued > 0 && <Print label="Print current slip" />}
      </div>
      <p>
        Single tab only. Refreshing clears the counter. Record the last number before leaving. Use a different
        prefix for each counter.
      </p>
    </>
  );
}
function Register() {
  const [start, from] = useState('09:00'),
    [end, to] = useState('11:00'),
    [length, change] = useState('15');
  const rows = slots(start, end, +length);
  const columns = ['Slot', 'Patient ID', 'Arrived', 'Token', 'Status'];
  const csv = [columns.join(','), ...rows.map((t) => t + ',,,,')].join('\r\n');
  return (
    <>
      <div className="res-fields">
        <label>
          Start
          <input type="time" value={start} onChange={(e) => from(e.target.value)} />
        </label>
        <label>
          End
          <input type="time" value={end} onChange={(e) => to(e.target.value)} />
        </label>
        <label>
          Minutes per slot
          <input type="number" min="5" max="180" value={length} onChange={(e) => change(e.target.value)} />
        </label>
      </div>
      {!rows.length ? (
        <p role="alert">Choose a same-day shift with room for a full slot of 5 to 180 minutes.</p>
      ) : (
        <>
          <div className="res-actions">
            <a
              download="appointment-register.csv"
              href={'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)}
            >
              <Download />
              Download CSV
            </a>
            <Print />
          </div>
          <div className="res-print res-table">
            <b>
              Appointment register · {rows.length} slots · {length} min
            </b>
            <table>
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((t) => (
                  <tr key={t}>
                    <td>{t}</td>
                    <td />
                    <td />
                    <td />
                    <td />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Only complete slots are included. Use separate sheets for breaks. The download contains no patient
            data.
          </p>
        </>
      )}
    </>
  );
}
function Reminder() {
  const [name, shop] = useState('कृषि सेवा केंद्र'),
    [amount, update] = useState('1500'),
    [message, notify] = useState('');
  const valid = name.trim() && +amount > 0 && +amount <= 10000000 && Number.isInteger(+amount);
  const text =
    'नमस्ते, ' +
    name.trim() +
    ' के खाते में ' +
    inr(+amount) +
    ' बाकी दिख रहे हैं। कृपया अपनी सुविधा से हिसाब मिला लें। अगर आपने भुगतान कर दिया है तो हमें बताएं, हम खाता जाँच लेंगे। धन्यवाद।';
  return (
    <>
      <div className="res-fields">
        <label>
          दुकान का नाम
          <input
            maxLength={70}
            value={name}
            onChange={(e) => {
              shop(e.target.value);
              notify('');
            }}
          />
        </label>
        <label>
          बाकी रकम ₹
          <input
            type="number"
            min="1"
            max="10000000"
            value={amount}
            onChange={(e) => {
              update(e.target.value);
              notify('');
            }}
          />
        </label>
      </div>
      {valid ? (
        <>
          <textarea aria-label="संदेश" readOnly rows={6} value={text} onFocus={(e) => e.target.select()} />
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(text);
                notify('संदेश कॉपी हो गया।');
              } catch {
                notify('ऊपर का संदेश चुनकर कॉपी करें।');
              }
            }}
          >
            <Copy />
            संदेश कॉपी करें
          </button>
        </>
      ) : (
        <p>दुकान का नाम और शून्य से अधिक पूरे रुपये डालें।</p>
      )}
      <div role="status">{message}</div>
      <p>संदेश अपने आप नहीं भेजा जाता। ग्राहक की अनुमति और नंबर जाँचकर ही साझा करें।</p>
    </>
  );
}
const line = (id: number) => ({ id, name: '', qty: '1', rate: '' });
const validMoney = (v: string) => /^\d+(\.\d{1,2})?$/.test(v) && +v <= 10000000;
function Invoice({ guide }: { guide?: string }) {
  const [head, setHead] = useState({ Business: '', 'Bill no.': '', Date: '', 'Customer (optional)': '' });
  const [items, set] = useState(() =>
    guide === 'retail-invoice-format'
      ? [
          { id: 1, name: 'Sample A', qty: '2', rate: '300' },
          { id: 2, name: 'Sample B', qty: '1', rate: '150' },
        ]
      : guide === 'partial-payment-billing'
        ? [{ id: 1, name: 'Sample item', qty: '1', rate: '1200' }]
        : [line(1)],
  );
  const [paid, pay] = useState(
    guide === 'retail-invoice-format' ? '500' : guide === 'partial-payment-billing' ? '800' : '0',
  );
  const complete = items.every(
    (item) =>
      item.name.trim() &&
      Number.isInteger(+item.qty) &&
      +item.qty > 0 &&
      +item.qty <= 10000 &&
      validMoney(item.rate),
  );
  const subtotal = (item: ReturnType<typeof line>) => paise(+item.rate) * +item.qty;
  const total = items.reduce((sum, item) => sum + subtotal(item), 0);
  const valid = complete && validMoney(paid) && paise(+paid) <= total;
  const ready = valid && head.Business.trim() && head['Bill no.'].trim() && head.Date;
  return (
    <>
      <div className="res-fields">
        {Object.entries(head).map(([label, value]) => (
          <label key={label}>
            {label}
            <input
              type={label === 'Date' ? 'date' : 'text'}
              maxLength={80}
              value={value}
              onChange={(e) => setHead({ ...head, [label]: e.target.value })}
            />
          </label>
        ))}
      </div>
      {items.map((item, i) => (
        <fieldset key={item.id}>
          <legend>Item {i + 1}</legend>
          <div className="res-fields">
            {(['name', 'qty', 'rate'] as const).map((key, j) => (
              <label key={key}>
                {['Description', 'Units', 'Rate ₹'][j]}
                <input
                  type={j ? 'number' : 'text'}
                  min={j === 1 ? 1 : 0}
                  max={j === 1 ? 10000 : 10000000}
                  step={j === 2 ? 0.01 : 1}
                  maxLength={90}
                  value={item[key]}
                  onChange={(e) =>
                    set(items.map((row) => (row === item ? { ...row, [key]: e.target.value } : row)))
                  }
                />
              </label>
            ))}
          </div>
          {items.length > 1 && (
            <button onClick={() => set(items.filter((row) => row !== item))}>Remove item {i + 1}</button>
          )}
        </fieldset>
      ))}
      <button disabled={items.length >= 100} onClick={() => set([...items, line(items.at(-1)!.id + 1)])}>
        + Add item
      </button>
      <label>
        Paid ₹<input type="number" min="0" step=".01" value={paid} onChange={(e) => pay(e.target.value)} />
      </label>
      {valid ? (
        <div className="res-print res-table">
          <h3>{head.Business || 'Invoice preview'}</h3>
          <p>
            Bill {head['Bill no.']} · {head.Date}
            {head['Customer (optional)'] && ' · ' + head['Customer (optional)']}
          </p>
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Units</th>
                <th>Rate</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.qty}</td>
                  <td>{inr(+item.rate)}</td>
                  <td>{inr(subtotal(item) / 100)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="res-total" role="status">
            <div>
              Total <b>{inr(total / 100)}</b>
            </div>
            <div>
              Paid <b>{inr(+paid)}</b>
            </div>
            <div>
              Due <b>{inr((total - paise(+paid)) / 100)}</b>
            </div>
          </div>
        </div>
      ) : (
        <p role="status">
          Enter item names, whole units and non-negative prices with up to two decimals. Payment cannot exceed
          the total.
        </p>
      )}
      {ready ? <Print /> : <p>Complete the business name, bill number, date and items to print.</p>}
    </>
  );
}
function ClinicTool({ token, standalone }: { token: boolean; standalone: boolean }) {
  const [simple, change] = useState(false);
  return (
    <>
      {standalone && (
        <div className="opd-tabs opd-mode">
          <button aria-pressed={!simple} onClick={() => change(false)}>
            Clinic demo
          </button>
          <button aria-pressed={simple} onClick={() => change(true)}>
            {token ? 'Basic slip only' : 'Fixed intervals'}
          </button>
        </div>
      )}
      {simple ? <small>Standalone utility · Separate from ATS Clinic</small> : null}
      <div hidden={simple}>{token ? <TokenDemo /> : <RegisterDemo />}</div>
      {standalone && (
        <div hidden={!simple} className="res-stack">
          {token ? <Tokens /> : <Register />}
        </div>
      )}
    </>
  );
}
export function ToolPanel({ id, guide }: { id: Tool; guide?: string }) {
  const [revision, reset] = useState(0);
  const hindi = id === 'udhar-calculator' || id === 'payment-reminder-hindi';
  return (
    <div className="res-panel" lang={hindi ? 'hi' : 'en'}>
      <div className="res-between">
        <small>{hindi ? 'इसी ब्राउज़र में' : 'Works in this tab'}</small>
        <button
          className="res-reset"
          onClick={() => {
            if (
              window.confirm(
                hindi ? 'भरी हुई जानकारी हटाएं?' : 'Clear this tool and restore its initial values?',
              )
            )
              reset((v) => v + 1);
          }}
        >
          <RotateCcw />
          {hindi ? 'फिर से' : 'Reset'}
        </button>
      </div>
      <div className="res-stack" key={revision}>
        {id === 'opd-token-generator' || id === 'clinic-appointment-register' ? (
          <ClinicTool token={id === 'opd-token-generator'} standalone={!guide} />
        ) : id === 'payment-reminder-hindi' ? (
          <Reminder />
        ) : id === 'invoice-generator' ? (
          <Invoice guide={guide} />
        ) : (
          <Calculator id={id} guide={guide} />
        )}
      </div>
      <noscript>Enable JavaScript to update this tool.</noscript>
    </div>
  );
}
