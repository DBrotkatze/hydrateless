import { describe, it, expect, vi, afterEach } from 'vitest';
import { render } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PopoverTrigger } from './OverlayParts.js';
import { Popover } from './Popover.js';
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from './Dropdown.js';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('popover trigger attributes', () => {
  it('renders popover and dropdown triggers without React DOM property warnings', () => {
    const errors: string[] = [];
    vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
      errors.push(args.map(String).join(' '));
    });

    const popover = render(
      <>
        <PopoverTrigger target="share" action="show">
          Share
        </PopoverTrigger>
        <Popover id="share">Hi there</Popover>
      </>,
    ).container;
    renderToStaticMarkup(
      <PopoverTrigger target="share" action="show">
        Share
      </PopoverTrigger>,
    );
    const plain = render(<PopoverTrigger target="plain">Toggle</PopoverTrigger>).container;
    const dropdown = render(
      <Dropdown>
        <DropdownTrigger>Actions</DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>Edit</DropdownItem>
        </DropdownMenu>
      </Dropdown>,
    ).container;
    const custom = render(
      <Dropdown>
        <DropdownTrigger popoverTarget="custom-menu">Actions</DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>Edit</DropdownItem>
        </DropdownMenu>
      </Dropdown>,
    ).container;

    vi.restoreAllMocks();

    expect(errors.filter((m) => /popovertarget/i.test(m))).toEqual([]);

    const popoverButton = popover.querySelector('button')!;
    expect(popoverButton.getAttribute('popovertarget')).toBe('share');
    expect(popoverButton.getAttribute('popovertargetaction')).toBe('show');

    const plainButton = plain.querySelector('button')!;
    expect(plainButton.getAttribute('popovertarget')).toBe('plain');
    expect(plainButton.hasAttribute('popovertargetaction')).toBe(false);

    const trigger = dropdown.querySelector('[data-hl-dropdown-trigger]')!;
    const menu = dropdown.querySelector('[data-hl-dropdown-menu]')!;
    expect(trigger.getAttribute('popovertarget')).toBe(menu.id);

    expect(custom.querySelector('[data-hl-dropdown-trigger]')!.getAttribute('popovertarget')).toBe(
      'custom-menu',
    );
  });
});
