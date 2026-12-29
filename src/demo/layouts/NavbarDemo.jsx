'use client' ;

/**
 * NavbarDemo — the end section of a `Navbar`, composed.
 *
 * The built-in controls as they come, then without one of them, then on a wide
 * screen only, then in a narrow bar whose title is cut.
 *
 * @module demo/layouts/NavbarDemo
 */

import Button from '@/components/Button' ;
import Navbar from '@/display/ui/Navbar' ;

import { MdShoppingCart as CartIcon , MdPerson as ProfileIcon } from 'react-icons/md' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

/**
 * The controls an application adds of its own, which `right` always shows.
 *
 * @param {Object} props
 * @param {Object} props.t - The texts.
 * @returns {React.ReactElement}
 */
const AppControls = ( { t } ) => (
    <>
        <Button icon={ CartIcon } shape="circle" size="sm" style="ghost" title={ t.cart } />
        <Button icon={ ProfileIcon } shape="circle" size="sm" style="ghost" title={ t.profile } />
    </>
) ;

/**
 * One demonstrated bar, with the line of code that produces it.
 *
 * @param {Object}          props
 * @param {React.ReactNode} props.children - The `Navbar`.
 * @param {string}          props.code     - The props under discussion.
 * @param {string}          props.title
 * @returns {React.ReactElement}
 */
const Case = ( { children , code , title } ) => (
    <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold opacity-70">{ title }</h3>
        { children }
        <code className="text-xs text-base-content/50">{ code }</code>
    </div>
) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.navbar'] - Dot notation path to the demo locale.
 */
const NavbarDemo = ( { path = 'demo.layouts.navbar' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <div className="card bg-base-200 shadow-xl">
            <div className="card-body max-sm:p-4">

                <h2 className="card-title block mb-4"><RichText>{ t.title }</RichText></h2>

                <div className="flex flex-col gap-6">

                    <Case title={ t.usual } code="<Navbar right={ … } />">
                        <Navbar className="rounded-box border border-base-300" right={ <AppControls t={ t } /> } />
                    </Case>

                    <Case title={ t.dropped } code="controls={ { theme : false } }">
                        <Navbar
                            className = "rounded-box border border-base-300"
                            controls  = { { theme : false } }
                            right     = { <AppControls t={ t } /> }
                        />
                    </Case>

                    <Case
                        title = { t.wide }
                        code  = "controls={ { lang : 'hidden lg:inline-flex' , theme : 'hidden lg:inline-flex' } }"
                    >
                        <Navbar
                            className = "rounded-box border border-base-300"
                            controls  = { {
                                lang  : 'hidden lg:inline-flex' ,
                                theme : 'hidden lg:inline-flex' ,
                            } }
                            right     = { <AppControls t={ t } /> }
                        />
                    </Case>

                    <Case
                        title = { t.narrow }
                        code  = "controls={ { lang : false , theme : false } }"
                    >
                        <div className="w-80 max-w-full">
                            <Navbar
                                className = "rounded-box border border-base-300"
                                controls  = { { lang : false , theme : false } }
                                right     = { <AppControls t={ t } /> }
                            />
                        </div>
                    </Case>

                </div>

                <p className="text-xs text-base-content/60"><RichText>{ t.note }</RichText></p>

            </div>
        </div>
    ) ;
} ;

NavbarDemo.displayName = 'NavbarDemo' ;

export default NavbarDemo ;
