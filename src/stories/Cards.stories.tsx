import Cards from './cards';
import { Button } from './Button';
import { Secondary } from './Button.stories';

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
  button: <Button {...Secondary.args} />,
  },
};

export const Large = {
  args: {
    title: 'Large Card',
    content: 'This is a large card.',
    size: 'large',
    button: <Button {...Secondary.args}/>
   
  },
};

export const WithBackground = {
  args: {
    title: 'Card with Background',
    content: 'Custom background color!',
    backgroundColor: '#f0f8ff',
    size: 'medium',
  button: <Button {...Secondary.args} />,
  },
};
