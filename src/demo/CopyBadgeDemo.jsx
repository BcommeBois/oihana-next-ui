'use client' ;

/**
 * CopyBadgeDemo — the two badges that act on their value : `CopyBadge` copies
 * it, `ContactBadge` calls or writes.
 *
 * The badges call back, they show no message of their own : the toasts are
 * wired here, as a screen would do.
 *
 * @module demo/CopyBadgeDemo
 */

import { MdSms } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import ContactBadge from '@/components/ContactBadge' ;
import CopyBadge    from '@/components/CopyBadge' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useToast , { ERROR , SUCCESS } from '@/contexts/toasts/useToast' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import { sizes } from '@/themes/components/badge' ;

const CODE   = 'AB-1042' ;
const EMAIL  = 'hello@example.org' ;
const FAX    = '01 23 45 67 90' ;
const MOBILE = '+33 6 12 34 56 78' ;
const PHONE  = '01 23 45 67 89' ;

const COLORS = [ 'primary' , 'accent' , 'neutral' ] ;
const STYLES = [ 'soft' , 'outline' , 'dash' ] ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.copyBadge'] - Dot notation path to the demo locale.
 */
const CopyBadgeDemo = ( { path = 'demo.display.copyBadge' } ) =>
{
    const t = useI18n( path ) ;

    const { toast } = useToast() ;

    const feedback =
    {
        onCopy      : value => toast( format( t.copied , value ) , SUCCESS ) ,
        onCopyError : ()    => toast( t.failed , ERROR ) ,
    } ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard text={ t.copy.text } title={ t.copy.title }>

                <Sample title={ t.copy.sizes }>
                    <div className="flex flex-wrap items-center gap-3">
                        { sizes.map( size => <CopyBadge key={ size } size={ size } value={ CODE } { ...feedback } /> ) }
                    </div>
                </Sample>

                <Sample title={ t.copy.styles }>
                    <div className="flex flex-wrap items-center gap-3">
                        { COLORS.map( color => <CopyBadge key={ color } color={ color } value={ CODE } { ...feedback } /> ) }
                        { STYLES.map( style => <CopyBadge key={ style } color="info" style={ style } value={ CODE } { ...feedback } /> ) }
                    </div>
                </Sample>

                <Sample title={ t.copy.empty }>
                    <p className="text-xs text-base-content/70">{ t.copy.emptyText }</p>
                    <CopyBadge value="" />
                    <CopyBadge value={ null } />
                </Sample>

            </ExampleCard>

            <ExampleCard text={ t.contact.text } title={ t.contact.title }>

                <Sample title={ t.contact.types }>
                    <div className="flex flex-wrap items-center gap-3">
                        <ContactBadge type="phone"  value={ PHONE }  { ...feedback } />
                        <ContactBadge type="mobile" value={ MOBILE } { ...feedback } />
                        <ContactBadge type="fax"    value={ FAX }    { ...feedback } />
                        <ContactBadge type="email"  value={ EMAIL }  { ...feedback } />
                    </div>
                </Sample>

                <Sample title={ t.contact.off }>
                    <div className="flex flex-wrap items-center gap-3">
                        <ContactBadge disabled type="phone" value={ PHONE } { ...feedback } />
                        <ContactBadge copyable={ false } type="email" value={ EMAIL } />
                    </div>
                </Sample>

                <Sample title={ t.contact.other }>
                    <div className="flex flex-wrap items-center gap-3">
                        <ContactBadge icon={ MdSms } scheme="sms:" type="mobile" value={ MOBILE } { ...feedback } />
                    </div>
                </Sample>

            </ExampleCard>

        </div>
    ) ;
} ;

CopyBadgeDemo.displayName = 'CopyBadgeDemo' ;

export default CopyBadgeDemo ;
