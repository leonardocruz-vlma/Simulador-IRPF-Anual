import React, { useState, useMemo } from 'react';
import { TaxData } from './types';
import { calculateIRPF, formatCurrency } from './utils/calculations';
import { InputField } from './components/InputField';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';

const App: React.FC = () => {
  const [data, setData] = useState<TaxData>({
    taxableIncome: 0,
    officialPension: 0,
    dependentsCount: 0,
    alimentandosCount: 0,
    educationExpenses: 0,
    medicalExpenses: 0,
    alimony: 0,
    otherDeductions: 0,
  });

  const result = useMemo(() => calculateIRPF(data), [data]);

  const updateField = (field: keyof TaxData, value: number) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setData({
      taxableIncome: 0,
      officialPension: 0,
      dependentsCount: 0,
      alimentandosCount: 0,
      educationExpenses: 0,
      medicalExpenses: 0,
      alimony: 0,
      otherDeductions: 0,
    });
  };

  const chartData = useMemo(() => {
    const colors = ['#bdc3c7', '#7f8c8d', '#4d4d4d', '#333333', '#F6B221'];
    return result.taxByBrackets.map((b, idx) => ({
      name: `Faixa ${b.bracket}`,
      base: b.baseValue,
      tax: b.taxValue,
      rate: `${(b.rate * 100).toFixed(1)}%`,
      color: colors[idx]
    }));
  }, [result]);

  return (
    <div className="min-h-screen bg-[#F5F7FA] font-['Inter'] flex flex-col">
      {/* Header Institucional Padronizado */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a 
              href="https://vlma.com.br/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-shrink-0"
            >
              <img 
                src="https://i.ibb.co/6cG3nF6W/VLMA-01.png" 
                alt="VLMA Advogados" 
                className="h-8 w-auto object-contain" 
              />
            </a>
            
            <div className="h-6 w-px bg-gray-300 hidden md:block"></div>
            
            <span className="text-gray-900 font-medium text-lg tracking-tight hidden md:block">
              Simulador IRPF
            </span>
          </div>

          <a 
            href="#" 
            className="flex items-center gap-2 bg-app-accent hover:bg-[#dfa01b] text-[#1f1f1f] px-6 py-2.5 rounded-lg font-semibold text-sm transition-all shadow-sm hover:shadow-md"
          >
            <i className="fa-brands fa-whatsapp text-lg"></i>
            <span>Fale com um especialista</span>
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-grow w-full">
        
        {/* Entradas */}
        <section className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-6 flex items-center gap-2">
              <i className="fa-solid fa-file-invoice-dollar text-app-accent text-lg"></i>
              Rendimentos
            </h2>
            <InputField 
              label="Rendimentos Tributáveis"
              value={data.taxableIncome}
              onChange={(val) => updateField('taxableIncome', val)}
              // icon="fa-solid fa-chart-line" 
              // Icon removed from props call to match cleaner style, keeping it in header
              helperText="Não incluir a parcela isenta de aposentadoria, reserva remunerada, reforma e pensão para declarante com 65 anos ou mais."
            />
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-6 flex items-center gap-2">
              <i className="fa-solid fa-calculator text-app-dark text-lg"></i>
              Deduções Legais
            </h2>
            <div className="flex flex-col gap-5">
              <InputField 
                label="Previdência Oficial"
                value={data.officialPension}
                onChange={(val) => updateField('officialPension', val)}
              />
              <div className="grid grid-cols-2 gap-4">
                <InputField 
                  label="Dependentes"
                  value={data.dependentsCount}
                  onChange={(val) => updateField('dependentsCount', val)}
                  type="number"
                  step="1"
                />
                <InputField 
                  label="Alimentandos"
                  value={data.alimentandosCount}
                  onChange={(val) => updateField('alimentandosCount', val)}
                  type="number"
                  step="1"
                />
              </div>
              <InputField 
                label="Despesa com Instrução"
                value={data.educationExpenses}
                onChange={(val) => updateField('educationExpenses', val)}
              />
              <InputField 
                label="Despesa Médica"
                value={data.medicalExpenses}
                onChange={(val) => updateField('medicalExpenses', val)}
              />
              <InputField 
                label="Pensão Alimentícia"
                value={data.alimony}
                onChange={(val) => updateField('alimony', val)}
              />
              <InputField 
                label="Outras Deduções"
                value={data.otherDeductions}
                onChange={(val) => updateField('otherDeductions', val)}
                helperText="Previdência Privada, Funpresp, FAPI. Carne-Leão: Livro Caixa"
              />
            </div>
          </div>

          {/* Botão Zerar Simulador */}
          <button 
            onClick={handleReset}
            className="w-full py-3 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-gray-900 rounded-lg text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <i className="fa-solid fa-rotate-left"></i>
            Zerar Simulador
          </button>
        </section>

        {/* Resultados */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card Imposto Efetivo */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 relative overflow-hidden flex flex-col justify-between h-full">
              <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                 <i className="fa-solid fa-scale-balanced text-8xl text-app-dark"></i>
              </div>
              <div className="relative z-10">
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">Imposto Efetivo (Final)</p>
                <h3 className="text-4xl font-black tracking-tight text-app-accent">{formatCurrency(result.effectiveTax)}</h3>
              </div>
              <div className="relative z-10 mt-6 pt-6 border-t border-gray-100 flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">Alíquota Efetiva</span>
                    <span className="font-bold text-2xl text-gray-800">{result.effectiveRate.toFixed(2)}%</span>
                  </div>
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center ${result.effectiveRate > 0 ? 'bg-orange-50 text-app-accent' : 'bg-gray-50 text-gray-300'}`}>
                    <i className="fa-solid fa-percent text-lg"></i>
                  </div>
              </div>
            </div>

            {/* Card Base de Calculo */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col justify-between h-full">
              <div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">Base de Cálculo</p>
                <h3 className="text-3xl font-black text-gray-800 tracking-tight">{formatCurrency(result.calculationBase)}</h3>
              </div>
              <div className="mt-4 bg-gray-50 p-4 rounded-lg border border-gray-100">
                <p className="text-gray-500 text-[11px] font-medium leading-relaxed">
                  Valor tributável após abatimento de <span className="text-gray-800 font-bold">{formatCurrency(result.totalDeductions)}</span> em deduções legais permitidas.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide flex items-center gap-2">
                <i className="fa-solid fa-chart-simple text-gray-400"></i>
                Análise por Faixa Tributária
              </h2>
              {result.totalTax !== result.effectiveTax && (
                <div className="flex items-center gap-2 text-app-accent bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100">
                  <i className="fa-solid fa-circle-info text-xs"></i>
                  <span className="text-[10px] font-bold uppercase">Desconto Progressivo</span>
                </div>
              )}
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11, fontWeight: 500 }} dy={10} />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-white p-4 shadow-xl rounded-lg border border-gray-100 text-gray-800">
                            <p className="font-bold text-[10px] uppercase tracking-widest text-gray-500 mb-2">{payload[0].payload.name}</p>
                            <p className="text-sm font-bold mb-3">Tributação: {payload[0].payload.rate}</p>
                            <div className="flex flex-col gap-1 border-t border-gray-100 pt-2">
                              <p className="text-xs flex justify-between gap-6 text-gray-500">
                                <span>Base:</span>
                                <span className="text-gray-900 font-bold">{formatCurrency(payload[0].payload.base)}</span>
                              </p>
                              <p className="text-xs flex justify-between gap-6 text-app-accent font-bold">
                                <span>Imposto:</span>
                                <span>{formatCurrency(payload[0].payload.tax)}</span>
                              </p>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="tax" radius={[4, 4, 4, 4]} barSize={40}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                    <LabelList dataKey="rate" position="top" offset={10} style={{ fontSize: '11px', fontWeight: '600', fill: '#64748b' }} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-[10px] uppercase font-bold tracking-widest border-b border-gray-200">
                    <th className="px-6 py-4">Nível de Tributação</th>
                    <th className="px-6 py-4">Alíquota</th>
                    <th className="px-6 py-4 text-right">Base Aplicada</th>
                    <th className="px-6 py-4 text-right">Imposto Gerado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {result.taxByBrackets.map((b) => (
                    <tr key={b.bracket} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-6 py-4 text-sm font-medium text-gray-700">FAIXA {b.bracket}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-tight ${b.rate > 0 ? 'bg-orange-50 text-orange-700 border border-orange-100' : 'bg-gray-100 text-gray-500 border border-gray-200'}`}>
                          {(b.rate * 100).toFixed(1)}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-sm text-gray-600">{formatCurrency(b.baseValue)}</td>
                      <td className="px-6 py-4 text-right font-bold text-gray-800">{formatCurrency(b.taxValue)}</td>
                    </tr>
                  ))}
                  <tr className="bg-gray-50">
                    <td colSpan={3} className="px-6 py-5 text-right text-gray-500 text-[10px] font-bold uppercase tracking-widest">Total Tabela Progressiva</td>
                    <td className="px-6 py-5 text-right font-black text-gray-800">{formatCurrency(result.totalTax)}</td>
                  </tr>
                  {result.totalTax !== result.effectiveTax && (
                    <tr className="bg-[#fff8f0] border-t border-orange-100">
                      <td colSpan={3} className="px-6 py-5 text-right text-[10px] uppercase tracking-widest text-orange-800 font-bold">Imposto Efetivo Final (Com Ajuste)</td>
                      <td className="px-6 py-5 text-right text-xl font-black text-app-accent">{formatCurrency(result.effectiveTax)}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                <span className="text-gray-400 text-xs font-medium">Desenvolvido por</span>
                <img src="https://i.ibb.co/6cG3nF6W/VLMA-01.png" alt="VLMA" className="h-4 w-auto opacity-80 grayscale hover:grayscale-0 transition-all" />
            </div>
            <p className="text-gray-400 text-xs text-center md:text-right font-medium">
                Conteúdo jurídico integralmente extraído do Panorama ITCMD.
            </p>
        </div>
      </footer>
    </div>
  );
};

export default App;