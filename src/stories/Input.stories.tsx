import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

const InputDemo = ({ label, placeholder, error, disabled, prefix }: any) => {
  const [value, setValue] = useState('');
  return (
    <div className="flex flex-col gap-1 w-64">
      {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 text-gray-500 text-sm">{prefix}</span>
        )}
        <input
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full border rounded-md px-3 py-2 text-sm outline-none transition
            ${prefix ? 'pl-7' : ''}
            ${error ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:border-blue-500'}
            ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
          `}
        />
      </div>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};

const meta: Meta<typeof InputDemo> = {
  title: 'Atoms/Input',
  component: InputDemo,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
    prefix: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof InputDemo>;

export const Default: Story = { args: { label: 'Email', placeholder: 'Enter email...' } };
export const WithError: Story = { args: { label: 'Email', placeholder: 'Enter email...', error: 'This field is required' } };
export const Disabled: Story = { args: { label: 'Email', placeholder: 'Enter email...', disabled: true } };
export const WithCurrencyPrefix: Story = { args: { label: 'Amount', placeholder: '0.00', prefix: '$' } };
export const Number: Story = { args: { label: 'Quantity', placeholder: '0', prefix: '#' } };