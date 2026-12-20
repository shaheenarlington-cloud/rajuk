export type LandUnit = 'sqft' | 'sqm' | 'katha' | 'bigha' | 'decimal';

export type ZoneType = 'residential' | 'commercial' | 'mixed_use' | 'industrial' | 'institutional';

export type RoadWidthUnit = 'ft' | 'm';

export interface ProjectData {
  id: string;
  projectName: string;
  clientName: string;
  location: string; // e.g. "Gulshan, Dhaka", "Dhanmondi, Dhaka", "Agrabad, Chattogram"
  authority: 'RAJUK' | 'CDA' | 'KDA' | 'RDA' | 'Municipality';
  landArea: number; // stored in sqft normalized internally or raw value with unit
  landUnit: LandUnit;
  plotWidth: number; // ft
  plotLength: number; // ft
  frontRoadWidth: number; // ft
  zoneType: ZoneType;
  buildingCategory: string; // e.g., "Residential Apartment (G+6)", "Commercial High-rise", "Mixed-Use"
  targetFloors: number;
  basementCount: number;
}

export interface CalculationResult {
  plotAreaSqFt: number;
  plotAreaSqM: number;
  plotAreaKatha: number;
  frontRoadWidthFt: number;
  maxGroundCoveragePercentage: number;
  maxGroundCoverageSqFt: number;
  baseFar: number;
  roadWidthBonusFar: number;
  totalPermissibleFar: number;
  maxGrossFloorAreaSqFt: number;
  maxBuildingHeightFt: number;
  maxBuildingHeightM: number;
  maxFloors: number;
  setbacks: {
    front: number; // ft
    rear: number; // ft
    sideLeft: number; // ft
    sideRight: number; // ft
  };
  parkingRequiredBays: number;
  estimatedUnits: number;
  openSpacePercentage: number;
}

export interface RuleClause {
  id: string;
  chapter: string;
  title: string;
  summary: string;
  fullText: string;
  category: 'FAR' | 'Setbacks' | 'Coverage' | 'Height' | 'Parking' | 'Fire Safety';
}
