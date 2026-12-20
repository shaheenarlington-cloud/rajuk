import React, { useState } from 'react';
import { ProjectData } from './types';
import { calculateBuildingMetrics } from './data/bnbcRules';
import { Header } from './components/Header';
import { FarCalculator } from './components/FarCalculator';
import { BuildingVisualizer } from './components/BuildingVisualizer';
import { RulesReference } from './components/RulesReference';
import { AiAssistant } from './components/AiAssistant';
import { SavedProjects } from './components/SavedProjects';

export default function App() {
  const [activeTab, setActiveTab] = useState<'calculator' | 'visualizer' | 'rules' | 'ai' | 'projects'>('calculator');

  const [project, setProject] = useState<ProjectData>({
    id: 'default-1',
    projectName: 'Gulshan Heights Residential',
    clientName: 'Amin Group',
    location: 'Gulshan-2, Dhaka',
    authority: 'RAJUK',
    landArea: 5,
    landUnit: 'katha',
    plotWidth: 50,
    plotLength: 72,
    frontRoadWidth: 30,
    zoneType: 'residential',
    buildingCategory: 'Residential G+8',
    targetFloors: 9,
    basementCount: 1,
  });

  const calculationResult = calculateBuildingMetrics(
    project.landArea,
    project.landUnit,
    project.frontRoadWidth,
    project.zoneType,
    project.targetFloors
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} projectName={project.projectName} />

      <main className="flex-1">
        {activeTab === 'calculator' && (
          <FarCalculator
            project={project}
            setProject={setProject}
            result={calculationResult}
            onNavigateToVisualizer={() => setActiveTab('visualizer')}
          />
        )}
        {activeTab === 'visualizer' && (
          <BuildingVisualizer project={project} result={calculationResult} />
        )}
        {activeTab === 'rules' && <RulesReference />}
        {activeTab === 'ai' && <AiAssistant project={project} result={calculationResult} />}
        {activeTab === 'projects' && (
          <SavedProjects currentProject={project} setProject={setProject} />
        )}
      </main>
    </div>
  );
}
