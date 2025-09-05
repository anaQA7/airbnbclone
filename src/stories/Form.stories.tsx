import type { Meta, StoryObj } from '@storybook/react';
import Form from '@/components/Form';

const meta: Meta<typeof Form> = {
  title: 'Components/Form',
  component: Form,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isLoading: {
      control: { type: 'boolean' },
      description: 'Shows loading state with disabled button and loading text',
    },
    onSubmit: {
      action: 'submitted',
      description: 'Callback function called when form is submitted',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes for the form',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    isLoading: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Default form behavior shows an alert when submitted without custom onSubmit handler',
      },
    },
  },
};

export const Loading: Story = {
  args: {
    isLoading: true,
  },
  argTypes: {
    isLoading: {
      table: { disable: true },
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the loading state with disabled button and loading text',
      },
    },
  },
};

export const WithCustomHandler: Story = {
  args: {
    isLoading: false,
    onSubmit: (email: string, password: string) => {
      alert(`Custom handler: ${email}`);
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how to integrate with custom authentication logic using the onSubmit prop',
      },
    },
  },
};