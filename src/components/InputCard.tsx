import React from 'react';
import type { FenceInput } from '../logic/fenceCalculations';

interface InputCardProps {
    values: FenceInput;
    onChange: (field: keyof FenceInput, value: string | boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="fenceLength">Fence Length</label>
                    <select
                        id="fenceLength"
                        value={values.fenceLength}
                        onChange={(e) => onChange('fenceLength', e.target.value)}
                    >
                        <option value="under-100">Under 100 linear ft</option>
                        <option value="100-200">100 - 200 linear ft</option>
                        <option value="200-300">200 - 300 linear ft</option>
                        <option value="over-300">300+ linear ft</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="fenceMaterial">Fence Material</label>
                    <select
                        id="fenceMaterial"
                        value={values.fenceMaterial}
                        onChange={(e) => onChange('fenceMaterial', e.target.value)}
                    >
                        <option value="chain-link">Chain Link</option>
                        <option value="wood">Wood (Pine/Cedar)</option>
                        <option value="vinyl">Vinyl</option>
                        <option value="aluminum">Aluminum</option>
                        <option value="wrought-iron">Wrought Iron</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="fenceHeight">Fence Height</label>
                    <select
                        id="fenceHeight"
                        value={values.fenceHeight}
                        onChange={(e) => onChange('fenceHeight', e.target.value)}
                    >
                        <option value="4ft">4 feet</option>
                        <option value="6ft">6 feet</option>
                        <option value="8ft">8 feet</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="terrain">Terrain</label>
                    <select
                        id="terrain"
                        value={values.terrain}
                        onChange={(e) => onChange('terrain', e.target.value)}
                    >
                        <option value="flat">Flat</option>
                        <option value="sloped">Sloped / Uneven</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="gates">Gates</label>
                    <select
                        id="gates"
                        value={values.gates}
                        onChange={(e) => onChange('gates', e.target.value)}
                    >
                        <option value="none">None</option>
                        <option value="single">1 Gate</option>
                        <option value="multiple">2+ Gates</option>
                    </select>
                </div>
            </div>

            <div style={{ marginTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
                <div className="checkbox-group" style={{ marginBottom: 'var(--space-3)' }}>
                    <input
                        type="checkbox"
                        id="existingRemoval"
                        checked={values.existingRemoval}
                        onChange={(e) => onChange('existingRemoval', e.target.checked)}
                    />
                    <label htmlFor="existingRemoval">Existing Fence Removal Required</label>
                </div>
                <div className="checkbox-group">
                    <input
                        type="checkbox"
                        id="permitRequired"
                        checked={values.permitRequired}
                        onChange={(e) => onChange('permitRequired', e.target.checked)}
                    />
                    <label htmlFor="permitRequired">Permit Required</label>
                </div>
            </div>
        </div>
    );
};
