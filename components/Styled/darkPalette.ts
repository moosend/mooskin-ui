import type { IStyledTheme } from './model';

// Neutral surfaces are shared. Keep each brand's shape, chart series and editor markers.
// A filled primary button needs a darker accent than links on a dark surface.
export const createDarkPalette = (palette: IStyledTheme): IStyledTheme => {
	const isMoosend = palette.brand === 'moosend';
	const accent = isMoosend ? '#60d6e2' : '#b6acff';
	const fill = isMoosend ? '#087780' : '#6554d9';
	const surface = '#1c2330';
	const raised = '#252e3d';
	const line = '#404c5e';
	const text = '#eef2f8';
	const muted = '#b3bed0';
	const status = {
		successIcon: '#63dfbf',
		errorIcon: '#ff9399',
		infoIcon: accent,
		warningIcon: '#ffbf78',
	};

	return {
		...palette,
		mode: 'dark',
		backgroundColors: {
			...palette.backgroundColors,
			background: '#121722',
			white: surface,
			altWhite: isMoosend ? '#192638' : '#191e2b',
			dropdown: raised,
			submenu: surface,
			accountNavigation: raised,
			autosExpression: raised,
			client: raised,
			createNew: fill,
			primary1: fill,
			primary1low: isMoosend ? 'rgba(96,214,226,0.14)' : 'rgba(182,172,255,0.16)',
			primary2: '#303b4e',
			secondary6: '#303650',
			gray100: raised,
			gray1: line,
			gray2: '#344055',
			grayAlpha: 'rgba(215,228,255,0.17)',
			grayAlpha100: 'rgba(215,228,255,0.09)',
			grayAlpha400: 'rgba(215,228,255,0.18)',
			medgray1: '#59677b',
			medgray2: '#697991',
			teal500: isMoosend ? fill : '#087f80',
			success: '#163b36',
			error: '#46252f',
			warning: '#453327',
			info: '#2b3050',
			...status,
		},
		fontColors: {
			...palette.fontColors,
			text,
			inverseText: text,
			dropdown: text,
			black: text,
			primary1: accent,
			primary2: text,
			primary3: isMoosend ? '#ffcb63' : '#59d5c6',
			primary4: status.errorIcon,
			secondary1: '#81db9e',
			secondary2: muted,
			secondary3: '#c4aeff',
			teal500: '#5bd7cf',
			red600: status.errorIcon,
			green600: status.successIcon,
			medgray1: muted,
			medgray2: muted,
			darkgray1: muted,
			darkgray2: text,
			darkgray3: text,
			grayAlpha: muted,
			grayAlpha400: '#98a6bb',
			checkboxUnselected: muted,
			createNew: '#ffffff',
			...status,
		},
		borderColors: {
			...palette.borderColors,
			primary1: accent,
			primary2: muted,
			secondary1: '#65be89',
			gray100: '#313c4c',
			gray1: line,
			gray2: line,
			medgray1: '#64738b',
			medgray2: '#64738b',
			grayAlpha: 'rgba(215,228,255,0.22)',
			grayAlpha100: 'rgba(215,228,255,0.14)',
			grayAlpha400: 'rgba(215,228,255,0.4)',
			...status,
		},
		reportColors: palette.reportColors && {
			...palette.reportColors,
			text,
			box2: status.errorIcon,
			box3: isMoosend ? muted : palette.reportColors.box3,
			box4: isMoosend ? palette.reportColors.box4 : muted,
			box5: text,
			box8: status.errorIcon,
		},
	};
};
