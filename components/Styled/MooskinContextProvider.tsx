import * as React from 'react';
import { enUS } from 'date-fns/locale';

import { createDarkPalette } from './darkPalette';
import variables from '../_utils/globals/variables';
import type { ISupportedLanguage } from '../_utils/globals/locales';
import { LocaleBySupportedLanguage } from '../_utils/globals/locales';

import type { IMooskinContext } from './model';

export const useMooskinContext = () => React.useContext(MooskinContext);

export const MooskinContext = React.createContext<IMooskinContext>({
	palette: variables,
	locale: enUS,
	setLocale: (_: ISupportedLanguage) => {},
});

interface ProviderProps {
	value?: Pick<IMooskinContext, 'palette'>;
	darkMode?: boolean;
}

export const MooskinContextProvider: React.FC<React.PropsWithChildren<ProviderProps>> = ({ children, value, darkMode = false }) => {
	const brand = value?.palette ?? variables;
	const palette = React.useMemo(() => (darkMode ? createDarkPalette(brand) : brand), [brand, darkMode]);
	const [locale, setLocale] = React.useState(enUS);

	const handleSetLocale = (language: ISupportedLanguage) => {
		const mappedLocale = LocaleBySupportedLanguage[language] || enUS;
		setLocale(mappedLocale);
	};

	return (
		<MooskinContext.Provider
			value={{
				palette,
				locale,
				setLocale: handleSetLocale,
			}}
		>
			{children}
		</MooskinContext.Provider>
	);
};

export const withMooskinContext = <P extends object>(Component: React.FC<P & IMooskinContext>): React.FC<P & IMooskinContext> => {
	const WithContext: React.FC<P & IMooskinContext> = (props) => {
		const context = useMooskinContext();
		return <Component {...props} palette={context.palette} locale={context.locale} setLocale={context.setLocale} />;
	};
	WithContext.displayName = Component.displayName || Component.name || 'Component';
	return WithContext;
};
