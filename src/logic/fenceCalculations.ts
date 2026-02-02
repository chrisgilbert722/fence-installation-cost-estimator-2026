export type FenceLength = 'under-100' | '100-200' | '200-300' | 'over-300';
export type FenceMaterial = 'chain-link' | 'wood' | 'vinyl' | 'aluminum' | 'wrought-iron';
export type FenceHeight = '4ft' | '6ft' | '8ft';
export type Terrain = 'flat' | 'sloped';
export type Gates = 'none' | 'single' | 'multiple';

export interface FenceInput {
    fenceLength: FenceLength;
    fenceMaterial: FenceMaterial;
    fenceHeight: FenceHeight;
    terrain: Terrain;
    gates: Gates;
    existingRemoval: boolean;
    permitRequired: boolean;
}

export interface FenceResult {
    baseCostLow: number;
    baseCostHigh: number;
    gateCostLow: number;
    gateCostHigh: number;
    removalCostLow: number;
    removalCostHigh: number;
    permitCostLow: number;
    permitCostHigh: number;
    totalLow: number;
    totalHigh: number;
    costPerFootLow: number;
    costPerFootHigh: number;
    timelineEstimate: string;
    maintenanceNote: string;
}

const BASE_COST_PER_LF: Record<FenceMaterial, { low: number; high: number }> = {
    'chain-link': { low: 15, high: 30 },
    'wood': { low: 20, high: 45 },
    'vinyl': { low: 25, high: 55 },
    'aluminum': { low: 30, high: 65 },
    'wrought-iron': { low: 35, high: 80 }
};

const LENGTH_VALUES: Record<FenceLength, number> = {
    'under-100': 75,
    '100-200': 150,
    '200-300': 250,
    'over-300': 400
};

const LENGTH_MULTIPLIERS: Record<FenceLength, number> = {
    'under-100': 1.0,
    '100-200': 1.1,
    '200-300': 1.25,
    'over-300': 1.4
};

const HEIGHT_MULTIPLIERS: Record<FenceHeight, number> = {
    '4ft': 1.0,
    '6ft': 1.2,
    '8ft': 1.4
};

const TERRAIN_MULTIPLIERS: Record<Terrain, number> = {
    'flat': 1.0,
    'sloped': 1.25
};

const GATE_COSTS: Record<Gates, { low: number; high: number }> = {
    'none': { low: 0, high: 0 },
    'single': { low: 150, high: 400 },
    'multiple': { low: 300, high: 900 }
};

const REMOVAL_COSTS = { low: 500, high: 2500 };
const PERMIT_COSTS = { low: 150, high: 800 };

const MAINTENANCE_NOTES: Record<FenceMaterial, string> = {
    'chain-link': 'Very low maintenance. May rust over time without galvanized or vinyl coating. Lifespan 15-20+ years. Most affordable option but least privacy.',
    'wood': 'Requires staining/sealing every 2-3 years. Susceptible to rot, insects, and warping. Lifespan 15-20 years with maintenance. Natural appearance, good privacy.',
    'vinyl': 'Virtually maintenance-free—occasional cleaning only. Won\'t rot, warp, or need painting. Lifespan 20-30+ years. Higher upfront cost, excellent durability.',
    'aluminum': 'Low maintenance—occasional cleaning. Won\'t rust or rot. Lifespan 20-30+ years. Good for decorative or pool fencing. Less privacy than solid options.',
    'wrought-iron': 'Requires periodic rust prevention and repainting. Extremely durable—lifespan 50+ years with maintenance. Premium appearance but highest cost.'
};

export function calculateFenceCost(input: FenceInput): FenceResult {
    const baseCostPerLf = BASE_COST_PER_LF[input.fenceMaterial];
    const lengthFt = LENGTH_VALUES[input.fenceLength];
    const lengthMultiplier = LENGTH_MULTIPLIERS[input.fenceLength];
    const heightMultiplier = HEIGHT_MULTIPLIERS[input.fenceHeight];
    const terrainMultiplier = TERRAIN_MULTIPLIERS[input.terrain];
    const gateCosts = GATE_COSTS[input.gates];

    // Calculate base fence costs
    const combinedMultiplier = lengthMultiplier * heightMultiplier * terrainMultiplier;
    const baseCostLow = Math.round(baseCostPerLf.low * lengthFt * combinedMultiplier);
    const baseCostHigh = Math.round(baseCostPerLf.high * lengthFt * combinedMultiplier);

    // Gate costs
    const gateCostLow = gateCosts.low;
    const gateCostHigh = gateCosts.high;

    // Removal costs
    const removalCostLow = input.existingRemoval ? REMOVAL_COSTS.low : 0;
    const removalCostHigh = input.existingRemoval ? REMOVAL_COSTS.high : 0;

    // Permit costs
    const permitCostLow = input.permitRequired ? PERMIT_COSTS.low : 0;
    const permitCostHigh = input.permitRequired ? PERMIT_COSTS.high : 0;

    // Total costs
    const totalLow = baseCostLow + gateCostLow + removalCostLow + permitCostLow;
    const totalHigh = baseCostHigh + gateCostHigh + removalCostHigh + permitCostHigh;

    // Cost per foot (base material cost with height/terrain multipliers)
    const costPerFootLow = Math.round(baseCostPerLf.low * heightMultiplier * terrainMultiplier);
    const costPerFootHigh = Math.round(baseCostPerLf.high * heightMultiplier * terrainMultiplier);

    // Timeline estimate
    let timelineEstimate: string;
    if (input.fenceLength === 'under-100') {
        timelineEstimate = '1-2 days';
    } else if (input.fenceLength === 'over-300' || input.terrain === 'sloped') {
        timelineEstimate = '1-2 weeks';
    } else {
        timelineEstimate = '2-4 days';
    }

    return {
        baseCostLow,
        baseCostHigh,
        gateCostLow,
        gateCostHigh,
        removalCostLow,
        removalCostHigh,
        permitCostLow,
        permitCostHigh,
        totalLow,
        totalHigh,
        costPerFootLow,
        costPerFootHigh,
        timelineEstimate,
        maintenanceNote: MAINTENANCE_NOTES[input.fenceMaterial]
    };
}
