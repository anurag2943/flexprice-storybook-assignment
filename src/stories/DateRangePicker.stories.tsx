import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Calendar } from 'lucide-react';

const DateRangePicker = ({ label }: { label: string }) => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const presets = [
    { label: 'Last 7 days', days: 7 },
    { label: 'Last 30 days', days: 30 },
    { label: 'Last 90 days', days: 90 },
  ];

  const applyPreset = (days: number) => {
    const toDate = new Date();
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - days);
    setFrom(fromDate.toISOString().split('T')[0]);
    setTo(toDate.toISOString().split('T')[0]);
  };

  return (
    <div className="flex flex-col gap-2 w-80">
      {label && <span className="text-sm font-medium text-gray-700">{label}</span>}
      <div className="flex items-center gap-2 border rounded-lg px-3 py-2 bg-white">
        <Calendar size={16} className="text-gray-400" />
        <input
          type="date"
          value={from}
          onChange={e => setFrom(e.target.value)}
          className="text-sm outline-none flex-1"
        />
        <span className="text-gray-400 text-sm">→</span>
        <input
          type="date"
          value={to}
          onChange={e => setTo(e.target.value)}
          className="text-sm outline-none flex-1"
        />
      </div>
      <div className="flex gap-2">
        {presets.map(p => (
          <button
            key={p.days}
            onClick={() => applyPreset(p.days)}
            className="text-xs px-2 py-1 border rounded-md hover:bg-gray-50 text-gray-600"
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
};

const meta: Meta<typeof DateRangePicker> = {
  title: 'Molecules/DateRangePicker',
  component: DateRangePicker,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof DateRangePicker>;

export const Default: Story = { args: { label: 'Date Range' } };
export const NoLabel: Story = { args: { label: '' } };
export const AnalyticsFilter: Story = { args: { label: 'Filter by date' } };