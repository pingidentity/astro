import { ButtonProps as ThemeUIButtonProps } from 'theme-ui';

import { TestingAttributes } from './shared/test';
import { HoverProps, PressProps } from './shared';

export interface ButtonProps extends
  HoverProps,
  PressProps,
  ThemeUIButtonProps,
  TestingAttributes {
  /**
   * Disables the button: it ignores presses and is announced as unavailable to
   * assistive technology. Prefer this over `disabled` (React's native prop),
   * which is deprecated here and triggers a console warning.
   *
   * @default false
   */
  isDisabled?: boolean,
  /**
   * Replaces the button content with an inline loader while keeping the
   * button's size, so layout doesn't shift. The button stays focusable; the
   * label is visually hidden (via `visibility: hidden`) and is NOT announced
   * to assistive technology. Provide an `aria-label` describing the loading
   * state if that information matters to screen reader users.
   */
  isLoading?: boolean,
  /**
   * Passed through to the underlying `<button>`. Leave unset in most cases;
   * use `0` only to add a button to the tab order in a composite widget (e.g.
   * a toolbar) that manages arrow-key navigation itself, and `-1` to exclude
   * it from tab navigation.
   *
   * @default undefined
   */
  tabIndex?: number,
}
