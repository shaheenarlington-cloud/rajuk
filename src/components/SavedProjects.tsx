import React, { useState, useEffect } from 'react';
import { ProjectData } from '../types';
import { Save, FolderOpen, Trash2, Plus, CheckCircle, Building } from 'lucide-react';

interface SavedProjectsProps {
  currentProject: ProjectData;
  setProject: (project: ProjectData) => void;
}

export const SavedProjects: React.FC<SavedProjectsProps> = ({ currentProject, setProject }) => {
  const [savedProjects, setSavedProjects] = useState<ProjectData[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('dhakaarch_projects');
    if (stored) {
      try {
        setSavedProjects(JSON.parse(stored));
      } catch (e) {
        console.error(e);
      }
    } else {
      // Default sample projects
      const defaults: ProjectData[] = [
        {
          id: '1',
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
        },
        {
          id: '2',
          projectName: 'Agrabad Commercial Plaza',
          clientName: 'Chittagong Builders',
          location: 'Agrabad C/A, Chattogram',
          authority: 'CDA',
          landArea: 10,
          landUnit: 'katha',
          plotWidth: 70,
          plotLength: 100,
          frontRoadWidth: 60,
          zoneType: 'commercial',
          buildingCategory: 'Commercial G+12',
          targetFloors: 13,
          basementCount: 2,
        },
      ];
      setSavedProjects(defaults);
      localStorage.setItem('dhakaarch_projects', JSON.stringify(defaults));
    }
  }, []);

  const handleSaveCurrent = () => {
    const updated = savedProjects.some((p) => p.id === currentProject.id)
      ? savedProjects.map((p) => (p.id === currentProject.id ? currentProject : p))
      : [...savedProjects, { ...currentProject, id: Date.now().toString() }];

    setSavedProjects(updated);
    localStorage.setItem('dhakaarch_projects', JSON.stringify(updated));
    setNotification('Project saved successfully!');
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLoad = (proj: ProjectData) => {
    setProject(proj);
    setNotification(`Loaded "${proj.projectName}" successfully!`);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDelete = (id: string) => {
    const updated = savedProjects.filter((p) => p.id !== id);
    setSavedProjects(updated);
    localStorage.setItem('dhakaarch_projects', JSON.stringify(updated));
  };

  const handleNewProject = () => {
    const fresh: ProjectData = {
      id: Date.now().toString(),
      projectName: 'New Dhaka Project',
      clientName: 'Private Client',
      location: 'Uttara, Dhaka',
      authority: 'RAJUK',
      landArea: 4,
      landUnit: 'katha',
      plotWidth: 45,
      plotLength: 64,
      frontRoadWidth: 20,
      zoneType: 'residential',
      buildingCategory: 'Residential G+7',
      targetFloors: 7,
      basementCount: 1,
    };
    setProject(fresh);
    setNotification('Created new blank project.');
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Saved Projects & Profiles</h1>
          <p className="text-sm text-slate-600">
            Save, load, and manage your architectural project designs and zoning calculations.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleNewProject}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 font-medium text-sm hover:bg-slate-50 shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4 text-slate-500" />
            <span>New Project</span>
          </button>
          <button
            onClick={handleSaveCurrent}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-medium text-sm hover:bg-emerald-700 shadow-sm transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save Current Project</span>
          </button>
        </div>
      </div>

      {notification && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl mb-6 flex items-center space-x-2 text-sm">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedProjects.map((proj) => (
          <div
            key={proj.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between hover:border-emerald-500 transition-colors space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 font-mono">
                  {proj.authority}
                </span>
                <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  {proj.zoneType}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{proj.projectName}</h3>
              <p className="text-xs text-slate-600">Client: {proj.clientName}</p>
              <p className="text-xs text-slate-500">{proj.location}</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 text-xs space-y-1 font-mono text-slate-700 border border-slate-100">
              <div className="flex justify-between">
                <span>Land Area:</span>
                <span>
                  {proj.landArea} {proj.landUnit}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Road Width:</span>
                <span>{proj.frontRoadWidth} ft</span>
              </div>
              <div className="flex justify-between">
                <span>Target Floors:</span>
                <span>G + {proj.targetFloors - 1}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <button
                onClick={() => handleLoad(proj)}
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 transition-colors shadow-sm"
              >
                <FolderOpen className="w-3.5 h-3.5" />
                <span>Load Project</span>
              </button>
              {savedProjects.length > 1 && (
                <button
                  onClick={() => handleDelete(proj.id)}
                  className="p-2 text-slate-400 hover:text-red-600 transition-colors rounded-lg hover:bg-red-50"
                  title="Delete Project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
