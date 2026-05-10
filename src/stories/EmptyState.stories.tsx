import type { Meta, StoryObj } from '@storybook/react';
import { FileText, Users, CreditCard, BarChart2 } from 'lucide-react';

const EmptyState = ({ icon, title, description, ctaLabel }: {
  icon: 'invoices' | 'customers' | 'plans' | 'usage';
  title: string;
  description: string;
  ctaLabel: string;
}) => {
  const icons = {
    invoices: <FileText size={40} className="text-gray-300" />,
    customers: <Users size={40} className="text-gray-300" />,
    plans: <CreditCard size={40} className="text-gray-300" />,
    usage: <BarChart2 size={40} className="text-gray-300" />,
  };

  return (
    <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
      <div className="mb-4">{icons[icon]}</div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 max-w-xs mb-6">{description}</p>
      <button className="px-4 py-2 bg-[#092E44] text-white text-sm rounded-lg hover:opacity-90 transition">
        {ctaLabel}
      </button>
    </div>
  );
};

const meta: Meta<typeof EmptyState> = {
  title: 'Organisms/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  argTypes: {
    icon: {
      control: 'select',
      options: ['invoices', 'customers', 'plans', 'usage'],
    },
    title: { control: 'text' },
    description: { control: 'text' },
    ctaLabel: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

export const NoInvoices: Story = {
  args: {
    icon: 'invoices',
    title: 'No invoices yet',
    description: 'Invoices will appear here once your customers are billed.',
    ctaLabel: 'Create Invoice',
  },
};

export const NoCustomers: Story = {
  args: {
    icon: 'customers',
    title: 'No customers found',
    description: 'Add your first customer to get started with billing.',
    ctaLabel: 'Add Customer',
  },
};

export const NoPlans: Story = {
  args: {
    icon: 'plans',
    title: 'No plans created',
    description: 'Create a pricing plan to start charging your customers.',
    ctaLabel: 'Create Plan',
  },
};

export const NoUsage: Story = {
  args: {
    icon: 'usage',
    title: 'No usage data',
    description: 'Usage metrics will appear once your customers start using your product.',
    ctaLabel: 'View Docs',
  },
};