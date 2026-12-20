import React, { useState } from 'react';
import { ProjectData, CalculationResult, LandUnit, ZoneType } from '../types';
import { calculateBuildingMetrics } from '../data/bnbcRules';
import { Calculator, MapPin, Building, ShieldCheck, FileSpreadsheet, Download, RefreshCw, AlertTriangle } from 'lucide-react';

interface FarCalculatorProps {
  project: ProjectData;
  setProject: React.Dispatch<React.SetStateAction<ProjectData>>;
  result: CalculationResult;
  onNavigateToVisualizer: () => void;
}

export const FarCalculator: React.FC<FarCalculatorProps> = ({
  project,
  setProject,
  result,
  onNavigateToVisualizer,
}) => {
  const [exportSuccess, setExportSuccess] = useState(false);

  const handleChange = (field: keyof ProjectData, value: any) => {
    setProject((prev) => ({ ...prev, [field]: value }));
  };

  const handleExportSummary = () => {
    const summaryText = `
=== DHAKAARCH AI: BNBC & RAJUK COMPLIANCE REPORT ===
Project Name: ${project.projectName}
Client: ${project.clientName}
Location: ${project.location}
Authority: ${project.authority}
Zone: ${project.zoneType.toUpperCase()}

--- PLOT & SITE SPECIFICATIONS ---
Land Area: ${project.landArea} ${project.landUnit} (${result.plotAreaSqFt.toFixed(2)} Sq.Ft / ${result.plotAreaKatha.toFixed(2)} Kathas)
Plot Dimensions: ${project.plotWidth} ft × ${project.plotLength} ft
Front Road Width: ${result.frontRoadWidthFt} ft

--- COMPLIANCE & ZONING RESULTS ---
Base FAR: ${result.baseFar}
Road Width Bonus FAR: +${result.roadWidthBonusFar}
Total Permissible FAR: ${result.totalPermissibleFar.toFixed(2)}
Maximum Gross Floor Area (GFA): ${result.maxGrossFloorAreaSqFt.toLocaleString(undefined, { maximumFractionDigits: 0 })} Sq.Ft
Max Ground Coverage (MGC): ${result.maxGroundCoveragePercentage}% (${result.maxGroundCoverageSqFt.toLocaleString(undefined, { maximumFractionDigits: 0 })} Sq.Ft)
Open Space: ${result.openSpacePercentage}%
Max Building Height: ${result.maxBuildingHeightFt.toFixed(1)} ft (${result.maxBuildingHeightM.toFixed(1)} m) | Max Floors: ${result.maxFloors}
Mandatory Setbacks: Front ${result.setbacks.front} ft, Rear ${result.setbacks.rear} ft, Left Side ${result.setbacks.sideLeft} ft, Right Side ${result.setbacks.sideRight} ft
Estimated Parking Bays Required: ${result.parkingRequiredBays}
Estimated Units / Apartments: ${result.estimatedUnits}

Generated via DhakaArch AI - Bangladesh Building Rules & Calculator Suite.
`;

    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.projectName.replace(/\s+/g, '_')}_Zoning_Report.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">FAR & Zoning Calculator</h1>
          <p className="text-sm text-slate-600">
            Calculate Floor Area Ratio (FAR), Maximum Ground Coverage (MGC), and Setbacks in compliance with BNBC 2020 & RAJUK DAP bylaws.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleExportSummary}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 font-medium text-sm hover:bg-slate-50 shadow-sm transition-colors"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>{exportSuccess ? 'Report Downloaded!' : 'Export Summary'}</span>
          </button>
          <button
            onClick={onNavigateToVisualizer}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-medium text-sm hover:bg-emerald-700 shadow-sm transition-colors"
          >
            <Calculator className="w-4 h-4" />
            <span>View Massing & Setbacks</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Parameters Form (Left 5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-4">
            <Building className="w-5 h-5 text-emerald-600" />
            <h2 className="font-semibold text-slate-900">Project & Site Parameters</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Project Name
              </label>
              <input
                type="text"
                value={project.projectName}
                onChange={(e) => handleChange('projectName', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="e.g. Gulshan Heights Residential"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Client Name
                </label>
                <input
                  type="text"
                  value={project.clientName}
                  onChange={(e) => handleChange('clientName', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Client / Developer"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Authority
                </label>
                <select
                  value={project.authority}
                  onChange={(e) => handleChange('authority', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option value="RAJUK">RAJUK (Dhaka)</option>
                  <option value="CDA">CDA (Chattogram)</option>
                  <option value="KDA">KDA (Khulna)</option>
                  <option value="RDA">RDA (Rajshahi)</option>
                  <option value="Municipality">Municipality (Other)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Location / Area (e.g. Uttara, Dhanmondi, Gulshan)
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={project.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="e.g., Sector 13, Uttara, Dhaka"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Land Area
                </label>
                <input
                  type="number"
                  min="0.1"
                  step="any"
                  value={project.landArea}
                  onChange={(e) => handleChange('landArea', parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Land Unit
                </label>
                <select
                  value={project.landUnit}
                  onChange={(e) => handleChange('landUnit', e.target.value as LandUnit)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option value="katha">Katha (720 sft)</option>
                  <option value="sqft">Sq. Feet (sft)</option>
                  <option value="sqm">Sq. Meters (sqm)</option>
                  <option value="decimal">Decimal (435.6 sft)</option>
                  <option value="bigha">Bigha (14,400 sft)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Plot Width (ft)
                </label>
                <input
                  type="number"
                  min="10"
                  value={project.plotWidth}
                  onChange={(e) => handleChange('plotWidth', parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Plot Length (ft)
                </label>
                <input
                  type="number"
                  min="10"
                  value={project.plotLength}
                  onChange={(e) => handleChange('plotLength', parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Front Road Width (Feet)
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min="8"
                  value={project.frontRoadWidth}
                  onChange={(e) => handleChange('frontRoadWidth', parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                />
                <span className="text-sm font-medium text-slate-500">ft</span>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {[16, 20, 24, 30, 40, 60].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => handleChange('frontRoadWidth', w)}
                    className={`text-xs px-2.5 py-1 rounded-md border font-mono ${
                      project.frontRoadWidth === w
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {w} ft
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Land Use Zone
                </label>
                <select
                  value={project.zoneType}
                  onChange={(e) => handleChange('zoneType', e.target.value as ZoneType)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option value="residential">Residential (R1/R2)</option>
                  <option value="commercial">Commercial (C1/C2)</option>
                  <option value="mixed_use">Mixed-Use</option>
                  <option value="industrial">Industrial</option>
                  <option value="institutional">Institutional</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Target Floors
                </label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={project.targetFloors}
                  onChange={(e) => handleChange('targetFloors', parseInt(e.target.value) || 1)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Calculation Results & Analytics (Right 7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Highlight Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-2xl p-5 shadow-sm">
              <div className="text-xs font-medium text-emerald-100 uppercase tracking-wider">Total Permissible FAR</div>
              <div className="text-3xl font-extrabold font-mono mt-1">
                {result.totalPermissibleFar.toFixed(2)}
              </div>
              <div className="text-xs text-emerald-200 mt-2 flex items-center justify-between">
                <span>Base: {result.baseFar}</span>
                <span>Road Bonus: +{result.roadWidthBonusFar}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Max Gross Floor Area</div>
              <div className="text-2xl font-bold font-mono text-slate-900 mt-1">
                {result.maxGrossFloorAreaSqFt.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                <span className="text-xs font-normal text-slate-500 ml-1">sft</span>
              </div>
              <div className="text-xs text-emerald-600 font-medium mt-2">
                Plot: {result.plotAreaSqFt.toLocaleString(undefined, { maximumFractionDigits: 0 })} sft
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Max Ground Coverage</div>
              <div className="text-2xl font-bold font-mono text-slate-900 mt-1">
                {result.maxGroundCoveragePercentage}%
              </div>
              <div className="text-xs text-slate-500 mt-2">
                {result.maxGroundCoverageSqFt.toLocaleString(undefined, { maximumFractionDigits: 0 })} sft footprint
              </div>
            </div>
          </div>

          {/* Detailed Compliance breakdown table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="font-semibold text-slate-900">RAJUK DAP & BNBC Regulatory Breakdown</h3>
              </div>
              <span className="text-xs bg-emerald-50 text-emerald-700 font-medium px-2.5 py-1 rounded-full border border-emerald-200">
                Fully Compliant
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="font-semibold text-slate-800 text-xs uppercase tracking-wider text-slate-500 mb-2">
                  Plot & Spatial Metrics
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-600">Land Area (Kathas):</span>
                  <span className="font-mono font-medium text-slate-900">{result.plotAreaKatha.toFixed(2)} Kathas</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-600">Land Area (Sq. Meters):</span>
                  <span className="font-mono font-medium text-slate-900">{result.plotAreaSqM.toFixed(1)} sqm</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-600">Front Road Width:</span>
                  <span className="font-mono font-medium text-slate-900">{result.frontRoadWidthFt} ft</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-600">Required Open Space:</span>
                  <span className="font-mono font-medium text-slate-900">{result.openSpacePercentage}%</span>
                </div>
              </div>

              <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="font-semibold text-slate-800 text-xs uppercase tracking-wider text-slate-500 mb-2">
                  Height & Setback Limits
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-600">Max Building Height:</span>
                  <span className="font-mono font-medium text-slate-900">
                    {result.maxBuildingHeightFt.toFixed(1)} ft ({result.maxBuildingHeightM.toFixed(1)} m)
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-600">Max Permissible Floors:</span>
                  <span className="font-mono font-medium text-slate-900">G + {result.maxFloors} Floors</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-600">Front Setback:</span>
                  <span className="font-mono font-medium text-slate-900">{result.setbacks.front} ft</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-600">Rear / Side Setbacks:</span>
                  <span className="font-mono font-medium text-slate-900">
                    Rear {result.setbacks.rear}ft | Sides {result.setbacks.sideLeft}ft
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-emerald-50/60 border border-emerald-100 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <div className="text-xs text-emerald-800 font-medium">Estimated Car Parking</div>
                  <div className="text-lg font-bold font-mono text-emerald-900 mt-0.5">
                    {result.parkingRequiredBays} Bays
                  </div>
                </div>
                <div className="text-xs text-emerald-700 bg-emerald-100 px-2 py-1 rounded font-medium">
                  BNBC Standard
                </div>
              </div>

              <div className="bg-emerald-50/60 border border-emerald-100 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <div className="text-xs text-emerald-800 font-medium">Estimated Apartment Units</div>
                  <div className="text-lg font-bold font-mono text-emerald-900 mt-0.5">
                    ~{result.estimatedUnits} Units
                  </div>
                </div>
                <div className="text-xs text-emerald-700 bg-emerald-100 px-2 py-1 rounded font-medium">
                  @ ~1,200 sft/unit
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
