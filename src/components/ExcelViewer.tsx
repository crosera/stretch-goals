'use client';

import { useState, useEffect } from 'react';
import { Stretch } from '@/types/stretch';
import { loadGoogleSheetData, loadLocalExcelData } from '@/utils/data';
import { StretchCard } from './stretches/StretchCard';
import { StretchModal } from './stretches/StretchModal';
import { ErrorAlert } from './ErrorAlert';

export default function ExcelViewer() {
  const [stretches, setStretches] = useState<Stretch[]>([]);
  const [selectedStretch, setSelectedStretch] = useState<Stretch | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await loadGoogleSheetData();
        setStretches(data);
        setError(null);
      } catch (err) {
        console.warn('Failed to load Google Sheet, falling back to local file:', err);
        try {
          const data = await loadLocalExcelData();
          setStretches(data);
          setError(null);
        } catch (localErr) {
          setError('Error loading data from both Google Sheets and local file.');
          console.error('Error loading local file:', localErr);
        }
      }
    };

    loadData();
  }, []);

  const filteredStretches = stretches.filter(stretch => {
    const searchLower = searchTerm.toLowerCase();
    
    // Helper function to safely convert value to a searchable string
    const safeString = (value: string | number | undefined | null): string => {
      if (value === null || value === undefined) return '';
      return String(value).toLowerCase();
    };
    
    // Search through all fields in the stretch object
    return Object.values(stretch).some(value => 
      safeString(value).includes(searchLower)
    );
  });

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Search Bar */}
      {stretches.length > 0 && (
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search stretches by any field (name, target area, sports, equipment, etc.)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      )}

      {/* Stretches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStretches.map((stretch, index) => (
          <StretchCard
            key={index}
            stretch={stretch}
            onClick={() => setSelectedStretch(stretch)}
          />
        ))}
      </div>

      {/* Stretch Details Modal */}
      <StretchModal
        stretch={selectedStretch}
        onClose={() => setSelectedStretch(null)}
      />
    </div>
  );
}