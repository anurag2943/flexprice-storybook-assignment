import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Search, X } from 'lucide-react';

const SearchBar = ({ placeholder, disabled }: { placeholder: string; disabled?: boolean }) => {
  const [value, setValue] = useState('');

  return (
    <div className="relative flex items-center w-72">
      <Search size={16} className="absolute left-3 text-gray-400" />
      <input
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full pl-9 pr-8 py-2 text-sm border rounded-lg outline-none transition
          ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white focus:border-blue-500'}
          border-gray-300`}
      />
      {value && (
        <button onClick={() => setValue('')} className="absolute right-3 text-gray-400 hover:text-gray-600">
          <X size={14} />
        </button>
      )}
    </div>
  );
};

const meta: Meta<typeof SearchBar> = {
  title: 'Molecules/SearchBar',
  component: SearchBar,
  tags: ['autodocs'],
  argTypes: {
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof SearchBar>;

export const Default: Story = { args: { placeholder: 'Search customers...' } };
export const Disabled: Story = { args: { placeholder: 'Search...', disabled: true } };
export const InvoiceSearch: Story = { args: { placeholder: 'Search invoices...' } };
export const PlanSearch: Story = { args: { placeholder: 'Search plans...' } };