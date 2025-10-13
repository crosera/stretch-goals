'use client';

import { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';

interface Stretch {
  Stretch: string;
  'Target Area': string;
  'Sub-Target'?: string;
  Additional?: string;
  Sports?: string;
  Timing?: string;
  Assitance?: string;
  'Required Equipment'?: string;
  Variants?: string;
  'Recommended Stretches'?: string;
  'Video Link'?: string;
  [key: string]: string | undefined;
}

function getYouTubeVideoId(url: string): string {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : '';
}

export default function ExcelViewer() {
  const [stretches, setStretches] = useState<Stretch[]>([]);
  const [selectedStretch, setSelectedStretch] = useState<Stretch | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadExcelData = async () => {
      try {
        const response = await fetch('/files/Test exercises.xlsx');
        const arrayBuffer = await response.arrayBuffer();
        const data = new Uint8Array(arrayBuffer);
        
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json<Stretch>(worksheet);
        
        // Validate and clean the data
        const validatedData = jsonData.map(rawStretch => ({
          ...rawStretch,
          name: rawStretch.name || '',
          target_area: rawStretch.target_area || '',
          difficulty: rawStretch.difficulty || '',
          duration: rawStretch.duration || '',
          description: rawStretch.description || '',
          benefits: rawStretch.benefits || '',
          cautions: rawStretch.cautions || ''
        }));
        
        setStretches(validatedData);
      } catch (err) {
        setError('Error loading Excel data. Please check the file path and format.');
        console.error('Error loading Excel file:', err);
      }
    };

    loadExcelData();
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
          <div
            key={index}
            className="border rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => setSelectedStretch(stretch)}
          >
            <h3 className="text-lg font-semibold mb-2">{stretch.Stretch || 'Unnamed Stretch'}</h3>
            <div className="space-y-1 text-sm">
              {stretch['Target Area'] && (
                <p><span className="font-medium">Target Area:</span> {stretch['Target Area']}</p>
              )}
              {stretch['Sub-Target'] && (
                <p><span className="font-medium">Sub-Target:</span> {stretch['Sub-Target']}</p>
              )}
              {stretch.Timing && (
                <p><span className="font-medium">Timing:</span> {stretch.Timing}</p>
              )}
              {stretch.Sports && (
                <p><span className="font-medium">Sports:</span> {stretch.Sports}</p>
              )}
            </div>
            <button
              className="mt-4 text-blue-600 hover:text-blue-800"
              onClick={() => setSelectedStretch(stretch)}
            >
              View Details →
            </button>
          </div>
        ))}
      </div>

      {/* Stretch Details Modal */}
      {selectedStretch && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold">{selectedStretch.Stretch}</h2>
              <button
                onClick={() => setSelectedStretch(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <p><span className="font-medium">Target Area:</span> {selectedStretch['Target Area']}</p>
                  {selectedStretch['Sub-Target'] && (
                    <p><span className="font-medium">Sub-Target Area:</span> {selectedStretch['Sub-Target']}</p>
                  )}
                  {selectedStretch.Timing && (
                    <p><span className="font-medium">Timing:</span> {selectedStretch.Timing}</p>
                  )}
                </div>
              </div>

              {selectedStretch.Additional && (
                <div>
                  <h3 className="font-semibold text-lg mb-2">Additional Information</h3>
                  <p className="text-gray-700">{selectedStretch.Additional}</p>
                </div>
              )}

              {selectedStretch.Sports && (
                <div>
                  <h3 className="font-semibold text-lg mb-2">Recommended for</h3>
                  <p className="text-gray-700">{selectedStretch.Sports}</p>
                </div>
              )}

              {(selectedStretch.Assitance || selectedStretch['Required Equipment']) && (
                <div>
                  <h3 className="font-semibold text-lg mb-2">Equipment & Assistance</h3>
                  {selectedStretch['Required Equipment'] && (
                    <p><span className="font-medium">Required Equipment:</span> {selectedStretch['Required Equipment']}</p>
                  )}
                  {selectedStretch.Assitance && (
                    <p><span className="font-medium">Assistance Needed:</span> {selectedStretch.Assitance}</p>
                  )}
                </div>
              )}

              {(selectedStretch.Variants || selectedStretch['Recommended Stretches']) && (
                <div>
                  <h3 className="font-semibold text-lg mb-2">Related Stretches</h3>
                  {selectedStretch.Variants && (
                    <p><span className="font-medium">Variations:</span> {selectedStretch.Variants}</p>
                  )}
                  {selectedStretch['Recommended Stretches'] && (
                    <p><span className="font-medium">Recommended Combinations:</span> {selectedStretch['Recommended Stretches']}</p>
                  )}
                </div>
              )}

              {selectedStretch['Video Link'] && (
                <div>
                  <h3 className="font-semibold text-lg mb-2">Video Tutorial</h3>
                  <div className="relative w-full aspect-video">
                    <iframe
                      className="absolute top-0 left-0 w-full h-full rounded-lg"
                      src={`https://www.youtube.com/embed/${getYouTubeVideoId(selectedStretch['Video Link'])}`}
                      title="YouTube video player"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedStretch(null)}
                className="px-4 py-2 bg-gray-100 text-gray-800 rounded hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}