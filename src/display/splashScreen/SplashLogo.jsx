'use client';

import ThemedImage from '../../components/images/ThemedImage';

import cn from '../../themes/helpers/cn';

/**
 * @typedef {Object} SplashLogoProps
 * @property {string} logo - Path to logo image
 * @property {string} [logoDark] - Path to the logo of a dark theme ; `logo` serves both without it
 * @property {string} [alt='Application logo'] - Alternative text for logo
 * @property {string} [className] - Additional CSS classes for container
 */

/**
 * Logo component for splash screen.
 * Uses ThemedImage for automatic theme-aware switching.
 *
 * One logo is preloaded. With two, neither is : both would be fetched, and only one is
 * shown. Loaded lazily, the hidden one is never asked for.
 *
 * @param {SplashLogoProps} props
 * @returns {React.JSX.Element}
 */
const SplashLogo = ( { logo, logoDark, alt = 'Application logo', className = '' } ) => (
    <div className={ cn( 'relative size-48', className ) }>
        <ThemedImage
            src      = { logo }
            dark     = { logoDark }
            alt      = { alt }
            fill     = { true }
            priority = { !logoDark }
        />
    </div>
);

export default SplashLogo;