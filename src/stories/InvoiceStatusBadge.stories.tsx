import type { Meta, StoryObj } from '@storybook/react';
import Chip from '../components/atoms/Chip/Chip';

const statusMap: Record<string, { label: string; variant: 'success' | 'warning' | 'failed' | 'info' | 'default' }> = {
  paid: { label: 'Paid', variant: 'success' },
  draft: { label: 'Draft', variant: 'default' },
  void: { label: 'Void', variant: 'failed' },
  pending: { label: 'Pending', variant: 'warning' },
  overdue: { label: 'Overdue', variant: 'failed' },
  processing: { label: 'Processing', variant: 'info' },
};

const InvoiceStatusBadge = ({ status }: { status: string }) => {
  const config = statusMap[status] ?? { label: status, variant: 'default' as const };
  return <Chip label={config.label} variant={config.variant} />;
};

const meta: Meta<typeof InvoiceStatusBadge> = {
  title: 'Molecules/InvoiceStatusBadge',
  component: InvoiceStatusBadge,
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      options: ['paid', 'draft', 'void', 'pending', 'overdue', 'processing'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof InvoiceStatusBadge>;

export const Paid: Story = { args: { status: 'paid' } };
export const Draft: Story = { args: { status: 'draft' } };
export const Void: Story = { args: { status: 'void' } };
export const Pending: Story = { args: { status: 'pending' } };
export const Overdue: Story = { args: { status: 'overdue' } };
export const Processing: Story = { args: { status: 'processing' } };