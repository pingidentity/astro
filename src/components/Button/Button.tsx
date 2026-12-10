import React, { forwardRef } from 'react';
import { mergeProps, useButton, useFocusRing } from 'react-aria';
import { Pressable, useHover, usePress } from '@react-aria/interactions';
import type { FocusableElement } from '@react-types/shared';
import { Button as ThemeUIButton } from 'theme-ui';

import {
  useAriaLabelWarning,
  useGetTheme,
  useLocalOrForwardRef,
  usePropWarning,
  useStatusClasses,
} from '../../hooks';
import { ButtonProps } from '../../types';
import { FocusEventHandler } from '../../types/shared';
import { getPendoID } from '../../utils/devUtils/constants/pendoID';
import Loader from '../Loader';

const displayName = 'Button';

/**
 * Button triggers an action, such as submitting a form or confirming a dialog.
 *
 * ## When to use
 *
 * - `default` variant for standard, low-emphasis actions.
 * - `primary` variant for the one main action on a screen or in a dialog.
 * - `critical` variant for destructive actions such as deleting data.
 * - `isLoading` to show an inline loader in place of the label during a
 *   pending action; the button keeps its size and remains in the tab order.
 *
 * ## When NOT to use
 *
 * - For navigation between pages — prefer a link (`Link`). A button that
 *   looks like a link (`variant="link"`) still behaves as a button.
 * - Do not use the native `disabled` prop; it is deprecated here. Disable
 *   with `isDisabled` instead.
 * - There is no error state — buttons trigger actions and do not convey
 *   input errors. Present errors on form controls such as TextField.
 *   (`variant="critical"` styles a destructive action, not an error.)
 *
 * ## Accessibility
 *
 * Keyboard: receives focus and activates with Enter and Space. When
 * `isLoading`, the visible label is visually hidden and not announced to
 * assistive technology — provide an `aria-label` describing the loading
 * state if that matters. When `isDisabled`, the button is announced as
 * unavailable.
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  const {
    children,
    className,
    isDisabled = false,
    isLoading,
    onBlur,
    onFocus,
    onHoverChange,
    onHoverEnd,
    onHoverStart,
    onKeyDown,
    onKeyUp,
    onPress,
    onPressChange,
    onPressEnd,
    onPressStart,
    onPressUp,
    tabIndex,
    value,
    onClick,
    variant = 'default',
    ...others
  } = props;
  const buttonRef = useLocalOrForwardRef<HTMLButtonElement>(ref);

  usePropWarning(props, 'disabled', 'isDisabled');
  const { isFocusVisible, focusProps } = useFocusRing();
  const { isPressed: isPressedFromContext } = usePress({ ref: buttonRef });

  const { buttonProps, isPressed } = useButton(
    {
      elementType: 'button',
      isDisabled,
      onBlur: onBlur as FocusEventHandler,
      onFocus: onFocus as FocusEventHandler,
      onKeyDown,
      onKeyUp,
      onPress,
      onPressChange,
      onPressEnd,
      onPressStart,
      onPressUp,
      value: value ? String(value) : undefined,
      onClick: onClick as (e: React.MouseEvent<FocusableElement>) => void,
      ...others,
    },
    buttonRef,
  );

  const { hoverProps, isHovered } = useHover({
    onHoverChange,
    onHoverEnd,
    onHoverStart,
  });

  const { classNames } = useStatusClasses(className, {
    isDisabled,
    isFocused: isFocusVisible,
    isHovered,
    isPressed: isPressed || isPressedFromContext,
  });

  const ariaLabel = props['aria-label'];
  useAriaLabelWarning('Button', ariaLabel, variant === 'filter');

  const { buttonLoaderSize } = useGetTheme();

  return (
    <Pressable
      ref={buttonRef}
      {...mergeProps({ ...buttonProps, tabIndex }, hoverProps, focusProps)}
    >
      <ThemeUIButton
        aria-label={ariaLabel}
        className={classNames}
        role="button"
        variant={variant}
        {...getPendoID(displayName)}
        {...others}
        sx={{
          ...(isLoading
            ? {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
            }
            : {}),
          ...((others as { sx?: object }).sx ?? {}),
        }}
      >
        {isLoading ? <span style={{ visibility: 'hidden' }}>{children}</span> : children}
        {isLoading && (
          <Loader
            size={buttonLoaderSize}
            sx={{ position: 'absolute' }}
          />
        )}
      </ThemeUIButton>
    </Pressable>
  );
});

Button.displayName = displayName;
export default Button;
