'use client'

import BackToTopButton from '@/components/buttons/BackToTopButton' ;

import useApplication from '@/contexts/application/useApplication'

const Layout = ( { children } ) =>
{
    const { rootClassName , rootStyle } = useApplication() ;
    return (
        <>
            <div className={ rootClassName } style={ rootStyle }>
                { children }
            </div>
            <BackToTopButton className="sticky bottom-6 z-10 mx-3 mb-4 self-end lg:mx-8" />
        </>
    );
}

export default Layout;