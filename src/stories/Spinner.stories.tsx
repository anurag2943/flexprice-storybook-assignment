import type { Meta, StoryObj } from '@storybook/react';
import { LoaderCircleIcon } from 'lucide-react';

const Spinner = ({ size, color }: { size: number; color: string }) => (
  <LoaderCircleIcon
    className="animate-spin"
    style={{ width: size, height: size, color }}
  />
);

const meta: Meta<typeof Spinner> = {
  title: 'Atoms/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: {
    size: { control: { type: 'range', min: 16, max: 64, step: 4 } },
    color: { control: 'color' },
  },
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = { args: { size: 24, color: '#092E44' } };
export const Small: Story = { args: { size: 16, color: '#092E44' } };
export const Large: Story = { args: { size: 48, color: '#092E44' } };
export const Colored: Story = { args: { size: 32, color: '#2F6FE2' } };