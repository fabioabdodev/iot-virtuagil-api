'use client';

import { useState } from 'react';
import { FlaskConical, RotateCcw } from 'lucide-react';

export function ManualLab() {
  const [client, setClient] = useState('Mercado Escola');
  const [max, setMax] = useState('8');
  const [reading, setReading] = useState('12');
  const [result, setResult] = useState('');

  function clear() {
    setClient('Mercado Escola');
    setMax('8');
    setReading('12');
    setResult('');
  }

  return (
    <section aria-label="Laboratório local" className="mx-auto max-w-3xl rounded-2xl border border-line bg-card p-5 sm:p-7">
      <div className="flex items-center gap-2 text-sm font-semibold text-muted">
        <FlaskConical size={18} aria-hidden /> Laboratório IoT
      </div>
      <h2 className="mt-3 text-2xl font-semibold">Teste uma regra de temperatura</h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        A simulação roda só neste navegador. Nenhuma leitura fica salva e ninguém recebe mensagens.
      </p>
      <form
        className="mt-5 grid gap-4 sm:grid-cols-2"
        onChange={() => setResult('')}
        onSubmit={(event) => {
          event.preventDefault();
          if (!client.trim() || !max || !reading) return;
          const exceeded = Number(reading) > Number(max);
          setResult(exceeded ? 'Acima do limite. A regra geraria um alerta.' : 'Dentro do limite. A regra não geraria alerta.');
        }}
      >
        <label className="grid gap-1.5 text-sm sm:col-span-2">
          Cliente fictício
          <input className="rounded-xl border border-line bg-bg px-3 py-3 text-base" required maxLength={80} pattern=".*\S.*" value={client} onChange={(e) => setClient(e.target.value)} />
        </label>
        <label className="grid gap-1.5 text-sm">
          Temperatura máxima (°C)
          <input className="rounded-xl border border-line bg-bg px-3 py-3 text-base" type="number" step="any" required value={max} onChange={(e) => setMax(e.target.value)} />
        </label>
        <label className="grid gap-1.5 text-sm">
          Leitura simulada (°C)
          <input className="rounded-xl border border-line bg-bg px-3 py-3 text-base" type="number" step="any" required value={reading} onChange={(e) => setReading(e.target.value)} />
        </label>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <button type="submit" className="btn-primary px-5 py-3 text-sm font-semibold">Testar regra</button>
          <button type="button" className="inline-flex items-center gap-2 px-3 py-3 text-sm" onClick={clear}>
            <RotateCcw size={15} aria-hidden /> Reiniciar
          </button>
        </div>
        <output aria-live="polite" className="text-sm font-medium sm:col-span-2">
          {result && `${client.trim()} · ${reading} °C — ${result}`}
        </output>
      </form>
    </section>
  );
}
