import type { Meta, StoryObj } from '@storybook/react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';

const TooltipDemo = ({ text, side, children }: { text: string; side: 'top' | 'bottom' | 'left' | 'right'; children: string }) => (
  <TooltipPrimitive.Provider delayDuration={300}>
    <TooltipPrimitive.Root>
      <TooltipPrimitive.Trigger asChild>
        <button className="px-3 py-1 border rounded-md text-sm bg-white">{children}</button>
      </TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content
          side={side}
          className="bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-md"
          sideOffset={6}
        >
          {text}
          <TooltipPrimitive.Arrow className="fill-gray-900" />
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  </TooltipPrimitive.Provider>
);

const meta: Meta<typeof TooltipDemo> = {
  title: 'Atoms/Tooltip',
  component: TooltipDemo,
  tags: ['autodocs'],
  argTypes: {
    side: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
    text: { control: 'text' },
    children: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof TooltipDemo>;

export const Top: Story = { args: { text: 'This is a tooltip', side: 'top', children: 'Hover me' } };
export const Bottom: Story = { args: { text: 'Tooltip on bottom', side: 'bottom', children: 'Hover me' } };
export const Left: Story = { args: { text: 'Tooltip on left', side: 'left', children: 'Hover me' } };
export const Right: Story = { args: { text: 'Tooltip on right', side: 'right', children: 'Hover me' } };