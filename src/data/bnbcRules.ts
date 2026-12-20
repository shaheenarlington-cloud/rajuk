import { LandUnit, ZoneType, CalculationResult, RuleClause } from '../types';

export const CONVERSION_FACTORS: Record<LandUnit, number> = {
  sqft: 1,
  sqm: 10.7639,
  katha: 720, // 1 katha = 720 sqft approx in standard real estate / RAJUK calculation
  bigha: 14400, // 1 bigha = 20 kathas = 14,400 sqft
  decimal: 435.6, // 1 decimal = 435.6 sqft
};

export const ZONING_RULES: Record<ZoneType, { name: string; baseFar: number; maxMgc: number; maxFloorsDefault: number }> = {
  residential: {
    name: 'Residential Zone (R1/R2)',
    baseFar: 2.5,
    maxMgc: 60,
    maxFloorsDefault: 7,
  },
  commercial: {
    name: 'Commercial Zone (C1/C2)',
    baseFar: 4.5,
    maxMgc: 70,
    maxFloorsDefault: 12,
  },
  mixed_use: {
    name: 'Mixed-Use (Commercial + Residential)',
    baseFar: 3.5,
    maxMgc: 65,
    maxFloorsDefault: 10,
  },
  industrial: {
    name: 'Industrial Zone',
    baseFar: 2.0,
    maxMgc: 50,
    maxFloorsDefault: 4,
  },
  institutional: {
    name: 'Institutional / Educational',
    baseFar: 2.5,
    maxMgc: 50,
    maxFloorsDefault: 6,
  },
};

/**
 * Calculates FAR, MGC, Setbacks, and Height based on BNBC & RAJUK DAP guidelines.
 */
export function calculateBuildingMetrics(
  landAreaRaw: number,
  landUnit: LandUnit,
  frontRoadWidthFt: number,
  zoneType: ZoneType,
  targetFloors: number
): CalculationResult {
  const plotAreaSqFt = landAreaRaw * (CONVERSION_FACTORS[landUnit] || 1);
  const plotAreaSqM = plotAreaSqFt / 10.7639;
  const plotAreaKatha = plotAreaSqFt / 720;

  const zoning = ZONING_RULES[zoneType] || ZONING_RULES.residential;

  // Road width bonus calculation as per RAJUK DAP rules:
  // For road width >= 20ft, bonus FAR increases proportionally up to limits.
  let roadBonus = 0;
  if (frontRoadWidthFt >= 20 && frontRoadWidthFt < 30) {
    roadBonus = 0.5;
  } else if (frontRoadWidthFt >= 30 && frontRoadWidthFt < 40) {
    roadBonus = 1.0;
  } else if (frontRoadWidthFt >= 40 && frontRoadWidthFt < 60) {
    roadBonus = 1.5;
  } else if (frontRoadWidthFt >= 60) {
    roadBonus = 2.0;
  }

  const totalPermissibleFar = Math.min(6.5, zoning.baseFar + roadBonus);
  const maxGrossFloorAreaSqFt = plotAreaSqFt * totalPermissibleFar;

  // Ground coverage based on plot size and road width
  let maxGroundCoveragePercentage = zoning.maxMgc;
  if (plotAreaSqFt < 1440) { // Less than 2 kathas
    maxGroundCoveragePercentage = Math.min(75, zoning.maxMgc + 10);
  } else if (plotAreaSqFt > 10000) { // Large plots
    maxGroundCoveragePercentage = Math.max(45, zoning.maxMgc - 10);
  }

  const maxGroundCoverageSqFt = (plotAreaSqFt * maxGroundCoveragePercentage) / 100;

  // Height limits: approx 10.5 ft per floor (3.2m), plus fire safety clearance
  // Max height also governed by road width (e.g., Road width * 1.5 to 2.0 multiplier depending on aviation/RAJUK rules)
  const maxFloors = Math.max(1, targetFloors);
  const maxBuildingHeightFt = maxFloors * 10.5;
  const maxBuildingHeightM = maxBuildingHeightFt / 3.28084;

  // Setback calculations as per BNBC Chapter 3 & RAJUK rules
  // Front setback usually min 5ft to 10ft depending on road width
  const frontSetback = frontRoadWidthFt < 16 ? 5 : frontRoadWidthFt < 24 ? 7 : 10;
  const rearSetback = Math.max(4, plotAreaSqFt > 3000 ? 6 : 4);
  const sideLeftSetback = plotAreaSqFt > 2000 ? 4 : 3;
  const sideRightSetback = plotAreaSqFt > 2000 ? 4 : 3;

  // Parking requirement rule of thumb: 1 car parking per 4-5 apartments or 1 per 1000 sqft commercial
  const estimatedUnits = Math.max(maxFloors, Math.floor((maxGrossFloorAreaSqFt * 0.75) / 1200)); // avg apartment 1200 sqft
  const parkingRequiredBays = Math.ceil(estimatedUnits / 4);

  const openSpacePercentage = 100 - maxGroundCoveragePercentage;

  return {
    plotAreaSqFt,
    plotAreaSqM,
    plotAreaKatha,
    frontRoadWidthFt,
    maxGroundCoveragePercentage,
    maxGroundCoverageSqFt,
    baseFar: zoning.baseFar,
    roadWidthBonusFar: roadBonus,
    totalPermissibleFar,
    maxGrossFloorAreaSqFt,
    maxBuildingHeightFt,
    maxBuildingHeightM,
    maxFloors,
    setbacks: {
      front: frontSetspaceCheck(frontSetback),
      rear: rearSetback,
      sideLeft: sideLeftSetback,
      sideRight: sideRightSetback,
    },
    parkingRequiredBays,
    estimatedUnits,
    openSpacePercentage,
  };
}

function frontSetspaceCheck(val: number): number {
  return val;
}

export const BNBC_RULE_DATABASE: RuleClause[] = [
  {
    id: 'bnbc-chap3-far',
    chapter: 'Chapter 3 (Part 3)',
    title: 'Floor Area Ratio (FAR) & Land Use Intensity',
    summary: 'FAR determines the maximum total floor area that can be constructed on a given plot size based on road width, location, and zoning category.',
    fullText: 'As per BNBC 2020 and RAJUK Detailed Area Plan (DAP), FAR is calculated by dividing the total covered area of all floors by the plot area. Road width is the primary determinant for allowable FAR bonuses in urban centers like Dhaka and Chattogram.',
    category: 'FAR',
  },
  {
    id: 'bnbc-mgc',
    chapter: 'Chapter 3 (Part 3)',
    title: 'Maximum Ground Coverage (MGC)',
    summary: 'Limits the percentage of land plot that can be built upon on the ground level, ensuring adequate open space, light, ventilation, and groundwater recharge.',
    fullText: 'MGC varies from 50% to 75% depending on plot size and zoning. Smaller plots (< 2 kathas) are allowed slightly higher coverage, while plots over 10,000 sqft require mandatory larger open spaces.',
    category: 'Coverage',
  },
  {
    id: 'bnbc-setbacks',
    chapter: 'Chapter 3 (Part 3)',
    title: 'Building Setbacks and Open Spaces',
    summary: 'Mandatory minimum distances between building exterior walls and plot boundaries for light, air circulation, privacy, and fire emergency access.',
    fullText: 'Front setback is calculated based on front road width (minimum 5ft to 10ft). Rear and side setbacks depend on building height and plot dimensions, ranging from 3ft to 8ft or more for high-rises.',
    category: 'Setbacks',
  },
  {
    id: 'bnbc-parking',
    chapter: 'Chapter 4 (Part 3)',
    title: 'Off-Street Parking Requirements',
    summary: 'Mandatory vehicle and motorcycle parking spaces required within the property footprint or basement for residential, commercial, and mixed-use buildings.',
    fullText: 'Residential: Typically 1 car space per 4 apartments or per 1500 sqft of floor area. Commercial: 1 car space per 750-1000 sqft of usable floor space. Adequate turning radius and ramp gradients (max 1:8 or 1:10) are required.',
    category: 'Parking',
  },
  {
    id: 'bnbc-fire-safety',
    chapter: 'Part 4 - Fire Protection & Life Safety',
    title: 'Fire Protection & Life Safety',
    summary: 'Mandatory fire exits, fire stairwells, smoke detectors, wet risers, water reservoirs, and sprinkler systems for buildings above specific heights.',
    fullText: 'Buildings exceeding 6 stories (approx 20 meters) require specialized fire-rated staircases with pressurization, fire lifts, independent water underground storage reservoirs (min 10,000 to 50,000 liters), and automatic sprinklers in commercial basements.',
    category: 'Fire Safety',
  },
  {
    id: 'bnbc-height',
    chapter: 'Chapter 2 (Part 3)',
    title: 'Building Height & Road Width Ratio',
    summary: 'Building height is strictly regulated by front road width to prevent overcrowding, ensure sunlight access, and maintain urban aesthetic.',
    fullText: 'Maximum building height cannot exceed the permissible limit defined by road width multipliers and Civil Aviation Authority height clearance zones (especially near airports like Dhaka HAT and Chattogram ZIA).',
    category: 'Height',
  },
];
