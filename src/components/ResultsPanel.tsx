import React from 'react';
import type { FenceResult } from '../logic/fenceCalculations';

interface ResultsPanelProps {
    result: FenceResult;
    material: string;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

const getMaterialLabel = (material: string): string => {
    const labels: Record<string, string> = {
        'chain-link': 'Chain Link',
        'wood': 'Wood',
        'vinyl': 'Vinyl',
        'aluminum': 'Aluminum',
        'wrought-iron': 'Wrought Iron'
    };
    return labels[material] || material;
};

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, material }) => {
    return (
        <div className="card" style={{ background: 'linear-gradient(135deg, #059669 0%, #047857 100%)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Fence Installation Cost ({getMaterialLabel(material)})
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-1)' }}>
                    {formatCurrency(result.totalLow)} – {formatCurrency(result.totalHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.85 }}>
                    Typical installation: {result.timelineEstimate}
                </p>
            </div>
        </div>
    );
};
