import { useState } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsPanel } from './components/ResultsPanel';
import { AdContainer } from './components/AdContainer';
import { BreakdownTable } from './components/BreakdownTable';
import { SEOText } from './components/SEOText';
import { Footer } from './components/Footer';
import { calculateFenceCost } from './logic/fenceCalculations';
import type { FenceInput } from './logic/fenceCalculations';

function App() {
  const [values, setValues] = useState<FenceInput>({
    fenceLength: '100-200',
    fenceMaterial: 'wood',
    fenceHeight: '6ft',
    terrain: 'flat',
    gates: 'single',
    existingRemoval: false,
    permitRequired: true
  });

  const handleChange = (field: keyof FenceInput, value: string | boolean) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  const result = calculateFenceCost(values);

  return (
    <>
      <main style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <Header />
        <InputCard values={values} onChange={handleChange} />
        <ResultsPanel result={result} material={values.fenceMaterial} />
        <AdContainer slotId="native-slot-placeholder" sticky={false} />
        <BreakdownTable result={result} />
        <SEOText />
        <Footer />
        <AdContainer slotId="sticky-footer-placeholder" sticky={true} />
      </main>
    </>
  );
}

export default App;
