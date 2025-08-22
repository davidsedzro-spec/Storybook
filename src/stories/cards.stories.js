import Cards from './cards';

export default {
  title: 'components/Card Previews',
  component: Cards,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
    size: { control: { type: 'select', options: ['small', 'medium', 'large', 'larger'] } },
  },
};

export const Medium = {
  args: {
    title: 'Medium Card',
    content: 'This is a medium card.',
    size: 'medium',
  },
};

export const Large = {
  args: {
    title: 'Large Card',
    content: 'This is a large card.',
    size: 'large',
  },
};

export const Larger = {
  args: {
    title: 'Larger Card',
    content: 'This is a larger card.',
    size: 'larger',
  },
};

export const WithBackground = {
  args: {
    title: 'Card with Background',
    content: 'Custom background color!',
    backgroundColor: '#f0f8ff',
    size: 'medium',
  },
};
