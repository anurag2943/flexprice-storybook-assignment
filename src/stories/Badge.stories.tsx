import type { Meta, StoryObj } from '@storybook/react';
import Chip from '../components/atoms/Chip/Chip';

const meta: Meta<typeof Chip> = {
  title: 'Atoms/Badge',
  component: Chip,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    variant: {
      control: 'select',
      options: ['default', 'success', 'warning', 'failed', 'info'],
    },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Chip>;

export const Default: Story = { args: { label: 'Default', variant: 'default' } };
export const Success: Story = { args: { label: 'Active', variant: 'success' } };
export const Warning: Story = { args: { label: 'Pending', variant: 'warning' } };
export const Failed: Story = { args: { label: 'Failed', variant: 'failed' } };
export const Info: Story = { args: { label: 'Info', variant: 'info' } };
export const Disabled: Story = { args: { label: 'Disabled', disabled: true } };