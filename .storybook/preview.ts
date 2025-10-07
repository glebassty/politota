import type { Preview } from '@storybook/nextjs'
import '../src/styles/fonts/fonts_storybook.css';
import "../src/styles/globals.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
};

export default preview;