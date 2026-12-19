/**
 * The kinds of row of {@link module:core/schema/contactRows}.
 *
 * @module core/schema/contactTypes
 *
 * @example
 * ```js
 * import { CONTACT_TYPES } from 'oihana-next-ui/core/schema/contactTypes' ;
 *
 * row.type === CONTACT_TYPES.EMAIL ? `mailto:${ row.value }` : `tel:${ row.value }` ;
 * ```
 */
export const CONTACT_TYPES = Object.freeze(
{
    EMAIL  : 'email' ,
    FAX    : 'fax' ,
    MOBILE : 'mobile' ,
    PHONE  : 'phone' ,
} ) ;
