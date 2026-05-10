import type { Meta, StoryObj } from '@storybook/react';
import { TrendingUp, TrendingDown, DollarSign, Users, FileText, Activity } from 'lucide-react';

const MetricCard = ({ label, value, trend, trendValue, icon }: any) => (
  <div className="bg-white border border-gray-200 rounded-xl p-5 w-64 shadow-sm">
    <div className="flex items-center justify-between mb-3">
      <span className="text-sm text-gray-500 font-medium">{label}</span>
      <span className="text-gray-400">{icon}</span>
    </div>
    <div className="text-2xl font-semibold text-gray-900 mb-2">{value}</div>
    {trend && (
      <div className={`flex items-center gap-1 text-sm ${trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
        {trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        <span>{trendValue}</span>
      </div>
    )}
  </div>
);

const meta: Meta<typeof MetricCard> = {
  title: 'Molecules/MetricCard',
  component: MetricCard,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    value: { control: 'text' },
    trendValue: { control: 'text' },
    trend: { control: 'select', options: ['up', 'down'] },
  },
};

export default meta;
type Story = StoryObj<typeof MetricCard>;

export const Revenue: Story = {
  args: { label: 'Total Revenue', value: '$48,295', trend: 'up', trendValue: '+12.5% this month', icon: <DollarSign size={18} /> },
};

export const Customers: Story = {
  args: { label: 'Active Customers', value: '1,284', trend: 'up', trendValue: '+4.3% this month', icon: <Users size={18} /> },
};

export const Invoices: Story = {
  args: { label: 'Invoices', value: '340', trend: 'down', trendValue: '-2.1% this month', icon: <FileText size={18} /> },
};

export const Usage: Story = {
  args: { label: 'API Calls', value: '2.4M', trend: 'up', trendValue: '+18% this month', icon: <Activity size={18} /> },
};

export const NoTrend: Story = {
  args: { label: 'Total Plans', value: '12', icon: <FileText size={18} /> },
};