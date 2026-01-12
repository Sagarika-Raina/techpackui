
import React, { useState } from 'react';
import type { TechPack, BillOfMaterialItem, SizeMeasurement, ConstructionDetail, Colorway } from '../types.ts';
import { TrashIcon, PlusIcon } from './icons.tsx';

interface TechPackDisplayProps {
  initialData: TechPack;
  onClose: () => void;
}

export const TechPackDisplay: React.FC<TechPackDisplayProps> = ({ initialData, onClose }) => {
  const [data, setData] = useState<TechPack>(() => ({
    ...initialData,
    billOfMaterials: initialData.billOfMaterials.map(item => ({ ...item, id: crypto.randomUUID() })),
    sizeChart: initialData.sizeChart.map(item => ({ ...item, id: crypto.randomUUID() })),
    constructionDetails: initialData.constructionDetails.map(item => ({ ...item, id: crypto.randomUUID() })),
    colorways: initialData.colorways.map(item => ({ ...item, id: crypto.randomUUID() })),
  }));

  const handleFieldChange = <T extends keyof TechPack>(field: T, value: TechPack[T]) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handleItemChange = <T extends BillOfMaterialItem | SizeMeasurement | ConstructionDetail | Colorway>(
    listName: keyof TechPack,
    index: number,
    field: keyof T,
    value: any
  ) => {
    const list = data[listName] as T[];
    const updatedList = list.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    setData(prev => ({ ...prev, [listName]: updatedList }));
  };

  const addItem = (listName: 'billOfMaterials' | 'sizeChart' | 'constructionDetails' | 'colorways') => {
    let newItem: any;
    switch (listName) {
      case 'billOfMaterials':
        newItem = { id: crypto.randomUUID(), name: '', description: '', quantity: '', type: 'Fabric', placement: '', weight: '', artwork: false };
        break;
      case 'sizeChart':
        newItem = { id: crypto.randomUUID(), pointOfMeasure: '', s: '', m: '', l: '', xl: '', tolerance: '' };
        break;
      case 'constructionDetails':
        newItem = { id: crypto.randomUUID(), detail: '', stitchType: '', spi: '' };
        break;
      case 'colorways':
        newItem = { id: crypto.randomUUID(), name: '', pantone: '' };
        break;
    }
    setData(prev => ({ ...prev, [listName]: [...prev[listName], newItem] }));
  };

  const removeItem = (listName: keyof TechPack, id: string) => {
    const list = data[listName] as { id: string }[];
    setData(prev => ({ ...prev, [listName]: list.filter(item => item.id !== id) }));
  };

  const EditableField = ({ value, onChange, className = '' }: { value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, className?: string }) => (
    <input type="text" value={value} onChange={onChange} className={`w-full bg-transparent focus:bg-white focus:ring-1 focus:ring-indigo-500 rounded px-2 py-1 -m-2 -my-1 ${className}`} />
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="sticky top-0 z-30 bg-gray-800 text-white shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <div className="flex flex-col">
            <h1 className="text-lg font-bold">TECH PACK DRAFT</h1>
            <p className="text-xs text-gray-300">A DETAILED LIST OF ALL MATERIALS AND COMPONENTS REQUIRED.</p>
          </div>
          <button onClick={onClose} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-md text-sm font-medium transition-colors">
            Close
          </button>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200">
          {/* Header Section */}
          <section className="border-b pb-6 mb-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div><label className="text-xs font-semibold text-gray-500">STYLE NAME</label><EditableField value={data.styleName} onChange={e => handleFieldChange('styleName', e.target.value)} /></div>
              <div><label className="text-xs font-semibold text-gray-500">STYLE #</label><EditableField value={data.styleNumber} onChange={e => handleFieldChange('styleNumber', e.target.value)} /></div>
              <div><label className="text-xs font-semibold text-gray-500">SEASON</label><EditableField value={data.season} onChange={e => handleFieldChange('season', e.target.value)} /></div>
              <div><label className="text-xs font-semibold text-gray-500">DESIGNER</label><EditableField value={data.designer} onChange={e => handleFieldChange('designer', e.target.value)} /></div>
            </div>
            <div className="mt-4">
              <label className="text-xs font-semibold text-gray-500">DESCRIPTION</label>
              <textarea value={data.description} onChange={e => handleFieldChange('description', e.target.value)} className="w-full bg-transparent focus:bg-white focus:ring-1 focus:ring-indigo-500 rounded px-2 py-1 -m-2 -my-1 mt-1 text-sm" rows={2}></textarea>
            </div>
          </section>

          {/* Bill of Materials */}
          <section className="mb-12">
            <h2 className="text-xl font-bold mb-4">BILL OF MATERIALS</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3">Qty</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Placement</th>
                    <th className="px-4 py-3">Weight</th>
                    <th className="px-4 py-3">Artwork</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.billOfMaterials.map((item, index) => (
                    <tr key={item.id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-2"><EditableField value={item.name} onChange={e => handleItemChange('billOfMaterials', index, 'name', e.target.value)} /></td>
                      <td className="px-4 py-2"><EditableField value={item.description} onChange={e => handleItemChange('billOfMaterials', index, 'description', e.target.value)} /></td>
                      <td className="px-4 py-2"><EditableField value={item.quantity} onChange={e => handleItemChange('billOfMaterials', index, 'quantity', e.target.value)} /></td>
                      <td className="px-4 py-2">
                        <select value={item.type} onChange={e => handleItemChange('billOfMaterials', index, 'type', e.target.value)} className="w-full bg-transparent focus:bg-white focus:ring-1 focus:ring-indigo-500 rounded px-2 py-1 -m-2 -my-1">
                          <option>Fabric</option><option>Trim</option><option>Hardware</option><option>Labeling</option>
                        </select>
                      </td>
                      <td className="px-4 py-2"><EditableField value={item.placement} onChange={e => handleItemChange('billOfMaterials', index, 'placement', e.target.value)} /></td>
                      <td className="px-4 py-2"><EditableField value={item.weight} onChange={e => handleItemChange('billOfMaterials', index, 'weight', e.target.value)} /></td>
                      <td className="px-4 py-2 text-center">
                        <button onClick={() => handleItemChange('billOfMaterials', index, 'artwork', !item.artwork)} className={`px-3 py-1 rounded-full text-xs font-bold ${item.artwork ? 'bg-green-200 text-green-800' : 'bg-gray-200 text-gray-800'}`}>
                          {item.artwork ? 'YES' : 'NO'}
                        </button>
                      </td>
                      <td className="px-4 py-2">
                        <button onClick={() => removeItem('billOfMaterials', item.id)} className="text-red-500 hover:text-red-700 p-1"><TrashIcon className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button onClick={() => addItem('billOfMaterials')} className="mt-4 flex items-center gap-2 px-4 py-2 bg-gray-800 text-white text-xs font-bold rounded-md hover:bg-gray-900">
              <PlusIcon className="w-4 h-4" /> ADD NEW ITEM
            </button>
          </section>

          {/* Other Sections... */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Size Chart */}
            <section>
              <h2 className="text-xl font-bold mb-4">SIZE CHART (in cm)</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                      <th className="px-4 py-3">Point of Measure</th>
                      <th className="px-4 py-3 text-center">S</th>
                      <th className="px-4 py-3 text-center">M</th>
                      <th className="px-4 py-3 text-center">L</th>
                      <th className="px-4 py-3 text-center">XL</th>
                      <th className="px-4 py-3">Tol.</th>
                      <th className="px-4 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.sizeChart.map((item, index) => (
                      <tr key={item.id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-2"><EditableField value={item.pointOfMeasure} onChange={e => handleItemChange('sizeChart', index, 'pointOfMeasure', e.target.value)} /></td>
                        <td className="px-4 py-2"><EditableField value={item.s} onChange={e => handleItemChange('sizeChart', index, 's', e.target.value)} className="text-center" /></td>
                        <td className="px-4 py-2"><EditableField value={item.m} onChange={e => handleItemChange('sizeChart', index, 'm', e.target.value)} className="text-center" /></td>
                        <td className="px-4 py-2"><EditableField value={item.l} onChange={e => handleItemChange('sizeChart', index, 'l', e.target.value)} className="text-center" /></td>
                        <td className="px-4 py-2"><EditableField value={item.xl} onChange={e => handleItemChange('sizeChart', index, 'xl', e.target.value)} className="text-center" /></td>
                        <td className="px-4 py-2"><EditableField value={item.tolerance} onChange={e => handleItemChange('sizeChart', index, 'tolerance', e.target.value)} /></td>
                        <td className="px-4 py-2"><button onClick={() => removeItem('sizeChart', item.id)} className="text-red-500 hover:text-red-700 p-1"><TrashIcon className="w-4 h-4" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button onClick={() => addItem('sizeChart')} className="mt-4 flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-800 text-xs font-bold rounded-md hover:bg-gray-300">
                <PlusIcon className="w-4 h-4" /> ADD ROW
              </button>
            </section>

            {/* Construction Details */}
            <section>
              <h2 className="text-xl font-bold mb-4">CONSTRUCTION DETAILS</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                      <th className="px-4 py-3">Detail</th>
                      <th className="px-4 py-3">Stitch Type</th>
                      <th className="px-4 py-3">SPI</th>
                      <th className="px-4 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.constructionDetails.map((item, index) => (
                      <tr key={item.id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-2"><EditableField value={item.detail} onChange={e => handleItemChange('constructionDetails', index, 'detail', e.target.value)} /></td>
                        <td className="px-4 py-2"><EditableField value={item.stitchType} onChange={e => handleItemChange('constructionDetails', index, 'stitchType', e.target.value)} /></td>
                        <td className="px-4 py-2"><EditableField value={item.spi} onChange={e => handleItemChange('constructionDetails', index, 'spi', e.target.value)} /></td>
                        <td className="px-4 py-2"><button onClick={() => removeItem('constructionDetails', item.id)} className="text-red-500 hover:text-red-700 p-1"><TrashIcon className="w-4 h-4" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button onClick={() => addItem('constructionDetails')} className="mt-4 flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-800 text-xs font-bold rounded-md hover:bg-gray-300">
                <PlusIcon className="w-4 h-4" /> ADD ROW
              </button>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};
