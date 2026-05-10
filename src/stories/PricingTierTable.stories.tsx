import type { Meta, StoryObj } from '@storybook/react';

type Tier = {
  from: number;
  to: number | 'inf';
  unitPrice: number;
  flatFee?: number;
};

const PricingTierTable = ({ tiers, currency, model }: {
  tiers: Tier[];
  currency: string;
  model: 'graduated' | 'volume';
}) => (
  <div className="border rounded-xl overflow-hidden w-full max-w-lg">
    <div className="px-4 py-3 bg-gray-50 border-b flex items-center justify-between">
      <span className="text-sm font-semibold text-gray-700">Pricing Tiers</span>
      <span className="text-xs text-gray-400 bg-white border px-2 py-0.5 rounded-full">{model}</span>
    </div>
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b">
          <th className="px-4 py-3 text-left text-gray-500 font-medium">From</th>
          <th className="px-4 py-3 text-left text-gray-500 font-medium">To</th>
          <th className="px-4 py-3 text-left text-gray-500 font-medium">Unit Price</th>
          <th className="px-4 py-3 text-left text-gray-500 font-medium">Flat Fee</th>
        </tr>
      </thead>
      <tbody>
        {tiers.map((tier, i) => (
          <tr key={i} className="border-t hover:bg-gray-50">
            <td className="px-4 py-3 text-gray-700">{tier.from.toLocaleString()}</td>
            <td className="px-4 py-3 text-gray-700">{tier.to === 'inf' ? '∞' : tier.to.toLocaleString()}</td>
            <td className="px-4 py-3 text-gray-700">{currency}{tier.unitPrice.toFixed(4)}</td>
            <td className="px-4 py-3 text-gray-700">{tier.flatFee ? `${currency}${tier.flatFee.toFixed(2)}` : '—'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const meta: Meta<typeof PricingTierTable> = {
  title: 'Organisms/PricingTierTable',
  component: PricingTierTable,
  tags: ['autodocs'],
  argTypes: {
    currency: { control: 'text' },
    model: {
      control: 'select',
      options: ['graduated', 'volume'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof PricingTierTable>;

export const Graduated: Story = {
  args: {
    currency: '$',
    model: 'graduated',
    tiers: [
      { from: 0, to: 1000, unitPrice: 0.0100 },
      { from: 1001, to: 10000, unitPrice: 0.0080 },
      { from: 10001, to: 100000, unitPrice: 0.0060 },
      { from: 100001, to: 'inf', unitPrice: 0.0040 },
    ],
  },
};

export const Volume: Story = {
  args: {
    currency: '$',
    model: 'volume',
    tiers: [
      { from: 0, to: 1000, unitPrice: 0.0100, flatFee: 0 },
      { from: 1001, to: 10000, unitPrice: 0.0075, flatFee: 5.00 },
      { from: 10001, to: 'inf', unitPrice: 0.0050, flatFee: 25.00 },
    ],
  },
};

export const Simple: Story = {
  args: {
    currency: '€',
    model: 'volume',
    tiers: [
      { from: 0, to: 500, unitPrice: 0.0200 },
      { from: 501, to: 'inf', unitPrice: 0.0100 },
    ],
  },
};