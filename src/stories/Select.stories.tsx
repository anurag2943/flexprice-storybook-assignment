import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const options = [
  { value: 'starter', label: 'Starter Plan' },
  { value: 'pro', label: 'Pro Plan' },
  { value: 'enterprise', label: 'Enterprise Plan' },
  { value: 'custom', label: 'Custom Plan' },
];

const Select = ({ label, placeholder, disabled }: {
  label: string;
  placeholder: string;
  disabled?: boolean;
}) => {
  const [value, setValue] = useState('');

  return (
    <div className="flex flex-col gap-1 w-64">
      {label && <span className="text-sm font-medium text-gray-700">{label}</span>}
      <div className="relative">
        <select
          value={value}
          onChange={e => setValue(e.target.value)}
          disabled={disabled}
          className={`w-full appearance-none border rounded-lg px-3 py-2 text-sm outline-none
            ${disabled ? 'bg-gray-100 cursor-not-allowed text-gray-400' : 'bg-white text-gray-700'}
            border-gray-300 focus:border-blue-500`}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
};

const meta: Meta<typeof Select> = {
  title: 'Atoms/Select',
  component: Select,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = { args: { label: 'Plan', placeholder: 'Select a plan...' } };
export const Disabled: Story = { args: { label: 'Plan', placeholder: 'Select a plan...', disabled: true } };
export const NoLabel: Story = { args: { label: '', placeholder: 'Select status...' } };