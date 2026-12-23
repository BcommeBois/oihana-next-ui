import padTo2Digits from 'vegas-js-core/src/numbers/padTo2Digits' ;

import droppedItems from './droppedItems' ;

/**
 * The name a browser gives to an image that has none : a screenshot, an image copied from a page.
 */
const UNNAMED = /^image(\.[a-z0-9]+)$/i ;

/**
 * An image copied from a page is made when it is pasted ; a file really called
 * « image.png » is older, in milliseconds.
 * @type {number}
 */
const JUST_MADE = 10000 ;

/**
 * @param {Date} date
 * @returns {string} `2026-12-23-140509`, in the time of the reader.
 */
const stamp = date => [
    date.getFullYear() ,
    padTo2Digits( date.getMonth() + 1 ) ,
    padTo2Digits( date.getDate() ) ,
    [ date.getHours() , date.getMinutes() , date.getSeconds() ].map( padTo2Digits ).join( '' ) ,
].join( '-' ) ;

/**
 * The last name given, for two pastes of the same second.
 */
const last = { rank : 0 , stamp : '' } ;

/**
 * What a paste holds, as {@link module:helpers/files/droppedItems} gives a drop. A
 * screenshot is always called « image.png » : it takes the date and the time, for two
 * of them not to have the same name.
 *
 * 🚨 Call it in the `paste` event itself : after it, the browser has nothing left to give.
 *
 * @module helpers/files/pastedFiles
 *
 * @param {?DataTransfer} clipboardData
 * @param {Date} [now]
 * @returns {{ files : File[] , folders : Array<{ entry : FileSystemDirectoryEntry , name : string }> }}
 *
 * @example
 * ```js
 * const { files } = pastedFiles( event.clipboardData ) ; // [ File « image-2026-12-23-140509.png » ]
 * ```
 */
const pastedFiles = ( clipboardData , now = new Date() ) =>
{
    const { files , folders } = droppedItems( clipboardData ) ;

    const named = files.map( file =>
    {
        const [ , extension ] = UNNAMED.exec( file.name ) ?? [] ;

        if ( !extension || Math.abs( now.getTime() - file.lastModified ) > JUST_MADE )
        {
            return file ;
        }

        const at = stamp( now ) ;

        last.rank  = last.stamp === at ? last.rank + 1 : 1 ;
        last.stamp = at ;

        return new File( [ file ] , `image-${ at }${ last.rank > 1 ? `-${ last.rank }` : '' }${ extension }` , { lastModified : file.lastModified , type : file.type } ) ;
    } ) ;

    return { files : named , folders } ;
} ;

export default pastedFiles ;
