import type { Meta, StoryObj } from '@storybook/react';

const UsageBar = ({ label, used, total, unit }: {
  label: string;
  used: number;
  total: number;
  unit: string;
}) => {
  const percent = Math.min((used / total) * 100, 100);
  const color = percent >= 90 ? '#DC2626' : percent >= 70 ? '#C2410C' : '#377E6A';

  return (
    <div className="w-80 flex flex-col gap-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-gray-700">{label}</span>
        <span className="text-gray-500">{used.toLocaleString()} / {total.toLocaleString()} {unit}</span>
      </div>
      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${percent}%`, backgroundColor: color }}
        />
      </div>
      <div className="text-xs text-gray-400">{percent.toFixed(1)}% used</div>
    </div>
  );
};

const meta: Meta<typeof UsageBar> = {
  title: 'Molecules/UsageBar',
  component: UsageBar,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    used: { control: { type: 'range', min: 0, max: 10000, step: 100 } },
    total: { control: { type: 'range', min: 100, max: 10000, step: 100 } },
    unit: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof UsageBar>;

export const Low: Story = { args: { label: 'API Calls', used: 1200, total: 10000, unit: 'calls' } };
export const Medium: Story = { args: { label: 'Storage', used: 7200, total: 10000, unit: 'MB' } };
export const High: Story = { args: { label: 'Seats', used: 9500, total: 10000, unit: 'seats' } };
export const Full: Story = { args: { label: 'Bandwidth', used: 10000, total: 10000, unit: 'GB' } };