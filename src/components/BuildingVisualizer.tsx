import React, { useState } from 'react';
import { ProjectData, CalculationResult } from '../types';
import { Layers, Maximize2, Compass, ShieldAlert, CheckCircle2, Sliders } from 'lucide-react';

interface BuildingVisualizerProps {
  project: ProjectData;
  result: CalculationResult;
}

export const BuildingVisualizer: React.FC<BuildingVisualizerProps> = ({ project, result }) => {
  const [viewMode, setViewMode] = useState<'siteplan' | 'floors' | 'massing'>('siteplan');

  // SVG viewport calculations for plot & building layout
  const plotW = Math.max(30, project.plotWidth);
  const plotL = Math.max(30, project.plotLength);
  const svgWidth = 400;
  const svgHeight = 400;
  const scale = Math.min(svgWidth / (plotW + 20), svgHeight / (plotL + 20));

  const scaledPlotW = plotW * scale;
  const scaledPlotL = plotL * scale;
  const originX = (svgWidth - scaledPlotW) / 2;
  const originY = (svgHeight - scaledPlotL) / 2;

  // Setbacks in feet
  const frontS = result.setbacks.front * scale;
  const rearS = result.setbacks.rear * scale;
  const leftS = result.setbacks.sideLeft * scale;
  const rightS = result.setbacks.sideRight * scale;

  const footprintX = originX + leftS;
  const footprintY = originY + rearS;
  const footprintW = Math.max(10, scaledPlotW - leftS - rightS);
  const footprintL = Math.max(10, scaledPlotL - frontS - rearS);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Schematic Design & Massing Visualizer</h1>
          <p className="text-sm text-slate-600">
            Interactive building footprint, setback clearances, and floor massing distribution for {project.projectName}.
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setViewMode('siteplan')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              viewMode === 'siteplan' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Site & Setbacks
          </button>
          <button
            onClick={() => setViewMode('floors')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              viewMode === 'floors' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Floor Distribution
          </button>
          <button
            onClick={() => setViewMode('massing')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              viewMode === 'massing' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            3D Elevation Profile
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Graphic / Canvas View (Left 7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col items-center justify-center min-h-[460px]">
          {viewMode === 'siteplan' && (
            <div className="w-full flex flex-col items-center">
              <div className="w-full flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Plot Setback & Footprint Layout (Top View)
                </span>
                <span className="text-xs px-2 py-1 bg-emerald-50 text-emerald-700 font-mono rounded border border-emerald-200">
                  Road at Bottom ({result.frontRoadWidthFt} ft wide)
                </span>
              </div>

              <div className="relative border-2 border-dashed border-slate-300 bg-slate-50 rounded-2xl p-4 flex items-center justify-center shadow-inner">
                <svg width={svgWidth} height={svgHeight} className="overflow-visible">
                  {/* Outer Plot Boundary */}
                  <rect
                    x={originX}
                    y={originY}
                    width={scaledPlotW}
                    height={scaledPlotL}
                    fill="#f1f5f9"
                    stroke="#64748b"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    rx="4"
                  />

                  {/* Building Footprint */}
                  <rect
                    x={footprintX}
                    y={footprintY}
                    width={footprintW}
                    height={footprintL}
                    fill="#10b981"
                    fillOpacity="0.15"
                    stroke="#059669"
                    strokeWidth="2.5"
                    rx="2"
                  />

                  {/* Footprint center label */}
                  <text
                    x={originX + scaledPlotW / 2}
                    y={originY + scaledPlotL / 2}
                    textAnchor="middle"
                    fill="#065f46"
                    fontSize="12"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    Building Footprint
                  </text>
                  <text
                    x={originX + scaledPlotW / 2}
                    y={originY + scaledPlotL / 2 + 16}
                    textAnchor="middle"
                    fill="#047857"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    ({result.maxGroundCoveragePercentage}% MGC)
                  </text>

                  {/* Front Road Marker */}
                  <rect
                    x={originX}
                    y={originY + scaledPlotL + 10}
                    width={scaledPlotW}
                    height="20"
                    fill="#cbd5e1"
                    rx="2"
                  />
                  <text
                    x={originX + scaledPlotW / 2}
                    y={originY + scaledPlotL + 24}
                    textAnchor="middle"
                    fill="#334155"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    Front Road ({result.frontRoadWidthFt} ft) ↕
                  </text>
                </svg>
              </div>

              <div className="grid grid-cols-4 gap-2 w-full mt-6 text-center text-xs">
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block">Front Setback</span>
                  <span className="font-bold font-mono text-slate-800">{result.setbacks.front} ft</span>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block">Rear Setback</span>
                  <span className="font-bold font-mono text-slate-800">{result.setbacks.rear} ft</span>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block">Left Setback</span>
                  <span className="font-bold font-mono text-slate-800">{result.setbacks.sideLeft} ft</span>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block">Right Setback</span>
                  <span className="font-bold font-mono text-slate-800">{result.setbacks.sideRight} ft</span>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'floors' && (
            <div className="w-full space-y-4">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Floor-by-Floor Area Distribution
              </div>
              <div className="space-y-2 max-h-[360px] overflow-y-auto pr-2">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-100 border border-slate-200 text-xs">
                  <span className="font-semibold text-slate-700">Roof / Lift Machine Room</span>
                  <span className="font-mono text-slate-600">Common Area (~{(result.maxGroundCoverageSqFt * 0.3).toFixed(0)} sft)</span>
                </div>

                {Array.from({ length: result.maxFloors }).map((_, idx) => {
                  const floorNum = result.maxFloors - idx;
                  return (
                    <div
                      key={floorNum}
                      className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs"
                    >
                      <div className="flex items-center space-x-2">
                        <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[10px]">
                          {floorNum}
                        </span>
                        <span className="font-semibold text-emerald-950">
                          Typical Floor {floorNum}
                        </span>
                      </div>
                      <span className="font-mono font-medium text-emerald-800">
                        {(result.maxGrossFloorAreaSqFt / result.maxFloors).toFixed(0)} sft
                      </span>
                    </div>
                  );
                })}

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800 text-white text-xs">
                  <span className="font-semibold">Ground Floor (Lobby & Parking)</span>
                  <span className="font-mono">{result.parkingRequiredBays} Parking Bays</span>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'massing' && (
            <div className="w-full flex flex-col items-center space-y-4">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                3D Building Elevation Profile (Max Height & Massing)
              </div>
              <div className="w-full bg-slate-900 rounded-2xl p-6 flex flex-col items-center justify-center text-white relative min-h-[300px]">
                <div className="absolute top-4 left-4 text-xs font-mono text-emerald-400">
                  Height: {result.maxBuildingHeightFt.toFixed(1)} ft ({result.maxBuildingHeightM.toFixed(1)} m)
                </div>
                <div className="absolute top-4 right-4 text-xs font-mono text-slate-400">
                  Total Floors: G + {result.maxFloors}
                </div>

                {/* Stylized Building Elevation Stack */}
                <div className="w-48 flex flex-col space-y-1 my-6 items-center">
                  <div className="w-full h-4 bg-emerald-500 rounded-t-lg flex items-center justify-center text-[10px] text-slate-950 font-bold">
                    ROOF / PARAPET
                  </div>
                  {Array.from({ length: result.maxFloors }).map((_, i) => (
                    <div
                      key={i}
                      className="w-full h-7 bg-slate-800 border border-slate-700 rounded flex items-center justify-between px-3 text-[10px] font-mono text-slate-300 hover:bg-emerald-900/40 transition-colors"
                    >
                      <span>Floor {result.maxFloors - i}</span>
                      <span className="text-emerald-400">Residential</span>
                    </div>
                  ))}
                  <div className="w-full h-8 bg-slate-700 rounded-b-lg flex items-center justify-center text-[10px] text-slate-200 font-bold">
                    GROUND FLOOR (LOBBY)
                  </div>
                </div>

                <div className="w-64 h-2 bg-slate-600 rounded-full mt-2" />
                <span className="text-[10px] text-slate-400 mt-1">Ground Level (Road Reference)</span>
              </div>
            </div>
          )}
        </div>

        {/* Project Summary & Validation Checklist (Right 5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-4">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h3 className="font-semibold text-slate-900">RAJUK & BNBC Compliance Checklist</h3>
            </div>

            <div className="space-y-3.5 text-sm">
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <div>
                  <div className="font-medium text-slate-900">Front Road Width Check</div>
                  <div className="text-xs text-slate-500">
                    Road width of {result.frontRoadWidthFt} ft qualifies for a +{result.roadWidthBonusFar} FAR bonus.
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <div>
                  <div className="font-medium text-slate-900">Maximum Ground Coverage (MGC)</div>
                  <div className="text-xs text-slate-500">
                    Footprint occupies {result.maxGroundCoveragePercentage}% ({result.maxGroundCoverageSqFt.toFixed(0)} sft), respecting open space rules.
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <div>
                  <div className="font-medium text-slate-900">Setbacks & Light/Ventilation</div>
                  <div className="text-xs text-slate-500">
                    Setbacks satisfy BNBC requirements for natural daylight and cross-ventilation.
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <div>
                  <div className="font-medium text-slate-900">Off-Street Parking Compliance</div>
                  <div className="text-xs text-slate-500">
                    {result.parkingRequiredBays} parking bays allocated for ~{result.estimatedUnits} residential units.
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-semibold text-slate-700 mb-1">Architectural Recommendation</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                For optimal structural efficiency and cost savings in Dhaka soil conditions, consider a raft foundation and shear wall core for buildings exceeding G+6 floors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
