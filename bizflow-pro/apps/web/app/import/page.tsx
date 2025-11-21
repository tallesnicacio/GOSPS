'use client';

import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function ImportPage() {
    const { user } = useAuth();
    const [file, setFile] = useState<File | null>(null);
    const [step, setStep] = useState(1);
    const [headers, setHeaders] = useState<string[]>([]);
    const [preview, setPreview] = useState<any[]>([]);
    const [fileBuffer, setFileBuffer] = useState('');
    const [mapping, setMapping] = useState({
        productName: '',
        materialType: '',
        blockNumber: '',
        length: '',
        width: '',
        thickness: '',
        netArea: '',
        grossArea: '',
    });
    const [result, setResult] = useState<any>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        const formData = new FormData();
        formData.append('file', file);

        const res = await fetch('http://localhost:3001/import/upload', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${user.token}`,
            },
            body: formData,
        });

        const data = await res.json();
        setHeaders(data.headers);
        setPreview(data.preview);
        setFileBuffer(data.fileBuffer);
        setStep(2);
    };

    const handleProcess = async () => {
        const res = await fetch('http://localhost:3001/import/process', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${user.token}`,
            },
            body: JSON.stringify({
                fileBuffer,
                mapping,
            }),
        });

        const data = await res.json();
        setResult(data);
        setStep(3);
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Import Wizard</h1>

            {step === 1 && (
                <div className="space-y-4">
                    <div className="border-2 border-dashed border-gray-300 p-12 text-center rounded-lg">
                        <input type="file" onChange={handleFileChange} accept=".xlsx,.csv" />
                    </div>
                    <button
                        onClick={handleUpload}
                        disabled={!file}
                        className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-400"
                    >
                        Upload & Preview
                    </button>
                </div>
            )}

            {step === 2 && (
                <div className="space-y-6">
                    <h2 className="text-xl font-semibold">Map Columns</h2>
                    <div className="grid grid-cols-2 gap-4">
                        {Object.keys(mapping).map((field) => (
                            <div key={field}>
                                <label className="block text-sm font-medium text-gray-700 capitalize">
                                    {field.replace(/([A-Z])/g, ' $1').trim()}
                                </label>
                                <select
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                    value={mapping[field as keyof typeof mapping]}
                                    onChange={(e) =>
                                        setMapping({ ...mapping, [field]: e.target.value })
                                    }
                                >
                                    <option value="">Select Column</option>
                                    {headers.map((h) => (
                                        <option key={h} value={h}>
                                            {h}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        ))}
                    </div>

                    <h3 className="text-lg font-medium mt-8">Preview Data</h3>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr>
                                    {headers.map((h) => (
                                        <th key={h} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {preview.map((row, i) => (
                                    <tr key={i}>
                                        {headers.map((h, j) => (
                                            <td key={j} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {row[j]}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <button
                        onClick={handleProcess}
                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                        Process Import
                    </button>
                </div>
            )}

            {step === 3 && result && (
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold">Import Results</h2>
                    <div className="bg-green-50 p-4 rounded-md">
                        <p className="text-green-700">Successfully imported: {result.success} records</p>
                    </div>
                    {result.errors > 0 && (
                        <div className="bg-red-50 p-4 rounded-md">
                            <p className="text-red-700">Errors: {result.errors}</p>
                            <ul className="list-disc pl-5 mt-2 text-sm text-red-600">
                                {result.details.map((d: any, i: number) => (
                                    <li key={i}>Row {JSON.stringify(d.row)}: {d.error}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                    <button
                        onClick={() => setStep(1)}
                        className="px-4 py-2 bg-gray-600 text-white rounded"
                    >
                        Import Another File
                    </button>
                </div>
            )}
        </div>
    );
}
