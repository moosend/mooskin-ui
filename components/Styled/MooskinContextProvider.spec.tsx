import * as React from 'react';
import { render } from '@testing-library/react';
import variables from '../_utils/globals/variables';
import { MooskinContextProvider, useMooskinContext } from './MooskinContextProvider';
import type { IStyledTheme } from './model';

const moosend: IStyledTheme = {
	...variables,
	brand: 'moosend',
	backgroundColors: { ...variables.backgroundColors, primary1: '#3fbaca' },
	styles: { buttonBorderRadius: '2px' },
};
const send: IStyledTheme = { ...variables, brand: 'sitecore-send' };

describe('Mooskin UI palettes', () => {
	it.each([moosend, send])('restores the original palette after a dark mode round trip for $brand', (palette) => {
		const original = JSON.stringify(palette);
		const observed: IStyledTheme[] = [];
		const Probe = () => {
			observed.push(useMooskinContext().palette!);
			return null;
		};
		const ui = (darkMode: boolean) => (
			<MooskinContextProvider value={{ palette }} darkMode={darkMode}>
				<Probe />
			</MooskinContextProvider>
		);
		const { rerender } = render(ui(false));
		expect(observed.pop()).toBe(palette);
		rerender(ui(true));
		const dark = observed.pop()!;
		expect(dark.mode).toBe('dark');
		expect(dark.backgroundColors.white).not.toBe(palette.backgroundColors.white);
		expect(dark.fontColors.primary1).toBe(palette.brand === 'moosend' ? '#60d6e2' : '#b6acff');
		expect(dark.styles).toEqual(palette.styles);
		expect(dark.backgroundColors.editorElement).toBe(palette.backgroundColors.editorElement);
		expect(dark.reportColors?.circleChart1).toBe(palette.reportColors?.circleChart1);
		rerender(ui(false));
		expect(observed.pop()).toBe(palette);
		expect(JSON.stringify(palette)).toBe(original);
	});

	it('keeps sibling content on the default palette and updates a dark scope when branding arrives', () => {
		const Probe = () => <span>{useMooskinContext().palette?.fontColors.primary1}</span>;
		const tree = (palette: IStyledTheme) => (
			<MooskinContextProvider>
				<MooskinContextProvider value={{ palette }} darkMode>
					<Probe />
				</MooskinContextProvider>
				<Probe />
			</MooskinContextProvider>
		);
		const { container, rerender } = render(tree(send));
		expect(container.textContent).toBe(`#b6acff${variables.fontColors.primary1}`);
		rerender(tree(moosend));
		expect(container.textContent).toBe(`#60d6e2${variables.fontColors.primary1}`);
	});
});
