import { version } from 'react';

/**
 * React 19 knows the `popoverTarget` and `popoverTargetAction` props and warns
 * in development when the lowercase attribute names are passed instead. React 18
 * does the reverse: it warns about the camelCase props and only passes the
 * lowercase names through. Pick the spelling the running React version accepts
 * so the `popovertarget` attribute renders without a warning on either one.
 */
const usesCamelCaseProps = Number.parseInt(version, 10) >= 19;

/**
 * Button props that set the native `popovertarget` attribute (and
 * `popovertargetaction` when `action` is given), spelled for the running React
 * version. The other spelling is dropped from `props`, so a caller's own prop
 * can't leave both on the element. React warns about a prop even when its value
 * is `undefined`, so the unused spelling must be absent rather than cleared.
 */
export function withPopoverTarget<P extends object>(
  props: P,
  target: string | undefined,
  action?: string,
): Record<string, unknown> {
  const rest = { ...props } as Record<string, unknown>;
  for (const key of [
    'popovertarget',
    'popovertargetaction',
    'popoverTarget',
    'popoverTargetAction',
  ]) {
    delete rest[key];
  }
  return usesCamelCaseProps
    ? { ...rest, popoverTarget: target, popoverTargetAction: action }
    : { ...rest, popovertarget: target, popovertargetaction: action };
}
