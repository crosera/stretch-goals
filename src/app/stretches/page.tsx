import ExcelViewer from '@/components/ExcelViewer';

export default function StretchesPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-8">Stretches Library</h1>
      <ExcelViewer />
    </main>
  );
}