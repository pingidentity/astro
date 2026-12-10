import React from 'react';
import PlusIcon from '@pingux/mdi-react/PlusIcon';
import { Meta, StoryFn } from '@storybook/react-vite';

import { useGetTheme } from '../../hooks';
import {
  Box,
  Button,
  Icon,
  Text,
} from '../../index';
import { ButtonProps } from '../../types';
import { FIGMA_LINKS } from '../../utils/designUtils/figmaLinks';

import { buttonArgTypes } from './buttonAttributes';

export default {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    ...buttonArgTypes,
  },
  args: {
    variant: 'default',
    children: 'Button Text',
  },
} satisfies Meta<typeof Button>;

/**
 * The default button variant, used for standard, low-emphasis actions.
 */
export const Default: StoryFn<ButtonProps> = (args: ButtonProps) => (
  <Button {...args} />
);

Default.parameters = {
  design: {
    type: 'figma',
    url: FIGMA_LINKS.button.default,
  },
};

/**
 * The primary button variant, used for the main call to action on a page or in a dialog.
 */
export const Primary = args => (
  <Button {...args} variant="primary">
    Button Text
  </Button>
);

Primary.parameters = {
  design: {
    type: 'figma',
    url: FIGMA_LINKS.button.primary,
  },
};

/**
 * The critical button variant for destructive actions such as deleting data.
 */
export const Critical = args => (
  <Button {...args} variant="critical">
    Button Text
  </Button>
);

Critical.parameters = {
  design: {
    type: 'figma',
    url: FIGMA_LINKS.button.critical,
  },
};

/**
 * A critical-styled link button, used for destructive actions rendered as links.
 */
export const CriticalLink = args => (
  <Button {...args} variant="criticalLink">
    Button Text
  </Button>
);

/**
 * Inline and inline-primary variants for low-emphasis actions that sit within other content.
 */
export const InlineButton = args => (
  <Box>
    <Button {...args} mb="sm" mr="auto" variant="inline">
      Button Text
    </Button>
    <Button {...args} mb="sm" mr="auto" variant="inlinePrimary">
      Button Text
    </Button>
  </Box>
);

InlineButton.parameters = {
  design: {
    type: 'figma',
    url: FIGMA_LINKS.button.inlineButton,
  },
};

/**
 * Button variants that combine text with a leading icon, across default, primary, and inline.
 */
export const TextIconButton = args => (
  <Box width={20}>
    <Button {...args} mb="sm" variant="withIcon">
      <Icon
        icon={PlusIcon}
        mr="xs"
        color="accent.30"
        size={20}
        title={{ name: 'Add Circle Icon' }}
      />
      Button Text
    </Button>
    <Button {...args} mb="sm" variant="primaryWithIcon">
      <Icon
        mr="xs"
        icon={PlusIcon}
        color="white"
        size={20}
        title={{ name: 'Add Circle Icon' }}
      />
      Button Text
    </Button>
    <Button {...args} mb="sm" mr="auto" variant="inlineWithIcon">
      <Icon
        icon={PlusIcon}
        mr="xs"
        color="accent.30"
        size={15}
        title={{ name: 'Add Circle Icon' }}
      />
      Button Text
    </Button>
    <Button {...args} mb="sm" mr="auto" variant="inlinePrimaryWithIcon">
      <Icon
        icon={PlusIcon}
        mr="xs"
        color="accent.30"
        size={15}
        title={{ name: 'Add Circle Icon' }}
      />
      Button Text
    </Button>
  </Box>
);

TextIconButton.parameters = {
  design: {
    type: 'figma',
    url: FIGMA_LINKS.button.textIconButton,
  },
};

/**
 * A disabled button using the `isDisabled` prop, which blocks interaction while keeping the label.
 */
export const Disabled = args => (
  <Button {...args} isDisabled>
    Button Text
  </Button>
);

Disabled.parameters = {
  design: {
    type: 'figma',
    url: FIGMA_LINKS.button.disabled,
  },
};

/**
 * Color block variants that pair a title and subtitle with a theme icon, toggled via controls.
 */
export const ColorBlockButton = args => {
  // Change `isConfigured` property in storybook controls
  const { isConfigured, ...props } = args;

  const { icons } = useGetTheme();

  const { CreateIcon } = icons;

  return (
    <Box>
      <Button mb="sm" {...props} variant="colorBlock" className={isConfigured ? 'is-configured' : ''}>
        <Box>
          <Text variant="buttonTitle">Title</Text>
          <Text variant="buttonSubtitle">Info</Text>
        </Box>
        <Icon icon={CreateIcon} title={{ name: 'Create Icon' }} />
      </Button>
      <Button {...props} variant="colorBlockPrimary" className={isConfigured ? 'is-configured' : ''}>
        <Box>
          <Text variant="buttonTitle">Title</Text>
          <Text variant="buttonSubtitle">Info</Text>
        </Box>
        <Icon icon={CreateIcon} title={{ name: 'Create Icon' }} />
      </Button>
    </Box>
  );
};

ColorBlockButton.argTypes = {
  isConfigured: {
    control: {
      type: 'boolean',
    },
    defaultValue: false,
  },
};

ColorBlockButton.parameters = {
  design: {
    type: 'figma',
    url: FIGMA_LINKS.button.colorBlockButton,
  },
};

/**
 * The filter variant, styled as a removable filter chip.
 */
export const Filter = () => (
  <Button variant="filter">
    Filter Text
  </Button>
);

/**
 * A loading button via `isLoading`, which shows an inline loader in place of the label.
 */
export const WithLoading = args => (
  <Button {...args} isLoading>
    Save
  </Button>
);

/**
 * The link variant, styled as a text link while remaining a real button element.
 */
export const LinkButton = () => (
  <Button variant="link">
    Link Button
  </Button>
);

/**
 * A boundary case: a button with a very long label. Button does not
 * truncate, ellipsize, or wrap its label — the base style sets
 * `white-space: nowrap` and `flex-shrink: 0`, so the button simply grows
 * to fit its content. Constrain or shorten long labels at the call site.
 */
export const LongTextOverflow = args => (
  <Button {...args}>
    This is an extremely long button label that keeps growing far past the
    width of a typical action button
  </Button>
);

/**
 * The same long label inside a narrow 20px container. Because the label
 * never wraps and the button never shrinks (`white-space: nowrap`,
 * `flex-shrink: 0`), the button overflows the container rather than
 * clipping, wrapping, or truncating the text. This is expected Button
 * behavior; size containers to fit their buttons.
 */
export const ConstrainedWidth = args => (
  <Box width={20}>
    <Button {...args}>
      This is an extremely long button label that keeps growing far past the
      width of a typical action button
    </Button>
  </Box>
);
