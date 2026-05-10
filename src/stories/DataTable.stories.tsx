import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

type Column = { key: string; label: string };
type Row = Record<string, any>;

const DataTable = ({ columns, rows, loading, emptyMessage }: {
  columns: Column[];
  rows: Row[];
  loading?: boolean;
  emptyMessage?: string;
}) => {
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sorted = [...rows].sort((a, b) => {
    if (!sortKey) return 0;
    return sortDir === 'asc'
      ? String(a[sortKey]).localeCompare(String(b[sortKey]))
      : String(b[sortKey]).localeCompare(String(a[sortKey]));
  });

  const totalPages = Math.ceil(sorted.length / pageSize);
  const paginated = sorted.slice((page - 1) * pageSize, page * pageSize);

  if (loading) return (
    <div className="border rounded-xl overflow-hidden w-full">
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>{columns.map(c => <th key={c.key} className="px-4 py-3 text-left text-gray-500 font-medium">{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {[1,2,3].map(i => (
            <tr key={i} className="border-t">
              {columns.map(c => (
                <td key={c.key} className="px-4 py-3">
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  if (!rows.length) return (
    <div className="border rounded-xl p-12 text-center text-gray-400">
      <div className="text-4xl mb-3">📭</div>
      <div className="font-medium">{emptyMessage || 'No data found'}</div>
    </div>
  );

  return (
    <div className="border rounded-xl overflow-hidden w-full">
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            {columns.map(c => (
              <th key={c.key} className="px-4 py-3 text-left text-gray-500 font-medium cursor-pointer hover:text-gray-800"
                onClick={() => handleSort(c.key)}>
                {c.label} {sortKey === c.key ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginated.map((row, i) => (
            <tr key={i} className="border-t hover:bg-gray-50">
              {columns.map(c => <td key={c.key} className="px-4 py-3 text-gray-700">{row[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-between px-4 py-3 border-t bg-gray-50 text-sm text-gray-500">
        <span>Page {page} of {totalPages}</span>
        <div className="flex gap-2">
          <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}
            className="px-3 py-1 border rounded disabled:opacity-40">Prev</button>
          <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-40">Next</button>
        </div>
      </div>
    </div>
  );
};

const COLUMNS: Column[] = [
  { key: 'name', label: 'Customer' },
  { key: 'plan', label: 'Plan' },
  { key: 'status', label: 'Status' },
  { key: 'amount', label: 'Amount' },
];

const ROWS: Row[] = Array.from({ length: 20 }, (_, i) => ({
  name: `Customer ${i + 1}`,
  plan: ['Starter', 'Pro', 'Enterprise'][i % 3],
  status: ['Active', 'Pending', 'Cancelled'][i % 3],
  amount: `$${(Math.random() * 1000).toFixed(2)}`,
}));

const meta: Meta<typeof DataTable> = {
  title: 'Molecules/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  argTypes: {
    loading: { control: 'boolean' },
    emptyMessage: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof DataTable>;

export const Default: Story = { args: { columns: COLUMNS, rows: ROWS } };
export const Loading: Story = { args: { columns: COLUMNS, rows: [], loading: true } };
export const Empty: Story = { args: { columns: COLUMNS, rows: [], emptyMessage: 'No customers found' } };