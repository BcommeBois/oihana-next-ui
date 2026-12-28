/**
 * What the preview of the folding side menu and the demo that frames it share.
 *
 * @module demo/menus/railSidebar/settings
 */

import { MdArchive , MdBarChart , MdCalendarViewWeek , MdDelete , MdDescription , MdEditNote , MdFolder , MdGroups , MdHome , MdImage , MdKey , MdPerson , MdPieChart , MdReceiptLong , MdSave , MdSettings , MdStar , MdStorage , MdToday } from 'react-icons/md' ;

import { COLLAPSE , DIVIDER , LINK , TITLE } from '@/contexts/navigation/types' ;

/** Where the preview lives, outside the chrome of the showcase. */
export const PREVIEW_PATH = '/preview/sidebar' ;

export const DEFAULTS = { active : 'notch' , exclusive : false , toggle : 'footer' , version : true } ;

const link  = ( id , Icon , more ) => ( { id , Icon , path : `${ PREVIEW_PATH }/${ id }` , type : LINK , ...more } ) ;
const group = ( id , Icon , items ) => ( { id , Icon , items , type : COLLAPSE } ) ;

/** Three levels, a badge, a long name and an entry with no icon. */
export const NAVIGATION =
[
    link( 'home' , MdHome ) ,
    link( 'favorites' , MdStar , { badge : { color : 'primary' , id : 'favorites' , size : 'sm' } } ) ,
    group( 'reports' , MdBarChart , [ link( 'day' , MdToday ) , link( 'week' , MdCalendarViewWeek ) ] ) ,
    link( 'media' , MdImage ) ,
    link( 'help' ) ,
    { type : DIVIDER } ,
    group( 'documents' , MdFolder , [ link( 'notes' , MdEditNote ) , link( 'minutes' , MdDescription ) , link( 'invoices' , MdReceiptLong ) ] ) ,
    group( 'team' , MdGroups , [ link( 'members' , MdPerson ) , link( 'groups' , MdGroups ) ] ) ,
    { id : 'settings' , type : TITLE } ,
    group( 'admin' , MdSettings ,
    [
        link( 'roles' , MdKey ) ,
        group( 'storage' , MdStorage , [ link( 'disks' , MdSave ) , link( 'trash' , MdDelete ) , link( 'quotas' , MdPieChart ) ] ) ,
        link( 'logs' , MdArchive ) ,
    ] ) ,
] ;
