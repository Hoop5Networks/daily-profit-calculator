import './App.css';
import { useMemo, useState } from 'react';

const getToday = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const DEFAULT_MATERIALS = [
  { name: 'Crushed Class 2', qty: 0, rate: 8 },
  { name: 'Munched', qty: 0, rate: 4 },
  { name: 'Import', qty: 0, rate: 125 }
];

const DEFAULT_EQUIPMENT = [
  { name: 'J50 Jaw', qty: 0, rate: 240 },
  { name: 'i54 Impact Crusher', qty: 0, rate: 340 },
  { name: 'McCloskey R230 Screen', qty: 0, rate: 200 },
  { name: 'Stacker', qty: 0, rate: 85 },
  { name: 'Muncher', qty: 0, rate: 240 },
  { name: 'Excavator', qty: 0, rate: 195 },
  { name: 'Water Truck', qty: 0, rate: 75 },
  { name: 'Water Buffalo', qty: 0, rate: 55 }
];

const DEFAULT_LABOR = [
  { name: 'Foreman', qty: 0, rate: 108 },
  { name: 'Journeyman Operator', qty: 0, rate: 106 },
  { name: 'Apprentice Operator', qty: 0, rate: 74 },
  { name: 'Laborer', qty: 0, rate: 44 }
];

function Section({
  title,
  rows,
  setter,
  updateQty,
  currency,
  subtotal
}) {
  return (
    <div>
      <div className="section-title">{title}</div>

      <div className="tableWrapper">
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Rate</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr key={row.name}>
                <td>{row.name}</td>

                <td className="qty">
                  <input
                    type="number"
                    value={row.qty}
                    onClick={(e) => e.target.select()}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) =>
                      updateQty(
                        setter,
                        rows,
                        index,
                        e.target.value
                      )
                    }
                  />
                </td>

                <td className="money">
                  {currency(row.rate)}
                </td>

                <td className="money">
                  {currency(row.qty * row.rate)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="subtotal">
        Subtotal: {currency(subtotal(rows))}
      </div>
    </div>
  );
}

export default function DailyProfitLossCalculator() {
  const [date, setDate] = useState(getToday());
  const [site, setSite] = useState('');

  const [materials, setMaterials] = useState(
    DEFAULT_MATERIALS.map(item => ({ ...item }))
  );

  const [equipment, setEquipment] = useState(
    DEFAULT_EQUIPMENT.map(item => ({ ...item }))
  );

  const [labor, setLabor] = useState(
    DEFAULT_LABOR.map(item => ({ ...item }))
  );

  const updateQty = (
    setter,
    rows,
    index,
    value
  ) => {
    const updated = rows.map((row, i) =>
      i === index
        ? {
            ...row,
            qty:
              value === ''
                ? 0
                : Number(value)
          }
        : row
    );

    setter(updated);
  };

  const subtotal = (rows) =>
    rows.reduce(
      (sum, row) => sum + row.qty * row.rate,
      0
    );

  const materialTotal = useMemo(
    () => subtotal(materials),
    [materials]
  );

  const equipmentTotal = useMemo(
    () => subtotal(equipment),
    [equipment]
  );

  const laborTotal = useMemo(
    () => subtotal(labor),
    [labor]
  );

  const dailyProfitLoss =
    materialTotal -
    equipmentTotal -
    laborTotal;

  const currency = (value) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);

  const resetForm = () => {
    setDate(getToday());

    setSite('');

    setMaterials(
      DEFAULT_MATERIALS.map(item => ({ ...item }))
    );

    setEquipment(
      DEFAULT_EQUIPMENT.map(item => ({ ...item }))
    );

    setLabor(
      DEFAULT_LABOR.map(item => ({ ...item }))
    );
  };

  return (
    <div className="container">
      <img
        src="/logo.png"
        alt="Fowler Contracting"
        className="logo"
      />

      <h1>Daily Profit / Loss Calculator</h1>

      <div className="headerFields">
        <div>
          <label>Date</label>

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
          />
        </div>

        <div>
          <label>Site</label>

          <input
            type="text"
            value={site}
            onChange={(e) =>
              setSite(e.target.value)
            }
          />
        </div>
      </div>

      <Section
        title="Material"
        rows={materials}
        setter={setMaterials}
        updateQty={updateQty}
        currency={currency}
        subtotal={subtotal}
      />

      <Section
        title="Equipment"
        rows={equipment}
        setter={setEquipment}
        updateQty={updateQty}
        currency={currency}
        subtotal={subtotal}
      />

      <Section
        title="Labor"
        rows={labor}
        setter={setLabor}
        updateQty={updateQty}
        currency={currency}
        subtotal={subtotal}
      />

      <div className="summary">
        <div>
          Material Revenue:{' '}
          {currency(materialTotal)}
        </div>

        <div>
          Equipment Cost:{' '}
          {currency(equipmentTotal)}
        </div>

        <div>
          Labor Cost:{' '}
          {currency(laborTotal)}
        </div>

        <div
          className="profit"
          style={{
            color:
              dailyProfitLoss > 0
                ? '#198754'
                : dailyProfitLoss < 0
                ? '#dc3545'
                : '#ffc107'
          }}
        >
          {dailyProfitLoss > 0
            ? '✅ PROFIT'
            : dailyProfitLoss < 0
            ? '❌ LOSS'
            : '⚠ BREAK EVEN'}
          : {currency(dailyProfitLoss)}
        </div>

        <button
          className="resetButton"
          onClick={resetForm}
        >
          Reset Form
        </button>
      </div>
    </div>
  );
}