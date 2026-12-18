import {
    MdAudiotrack ,
    MdInsertDriveFile ,
    MdMovie ,
    MdPictureAsPdf ,
} from 'react-icons/md' ;

/**
 * The icon of a file that has no thumbnail, by its MIME type : a PDF, a video,
 * a sound, or a plain file.
 *
 * @module components/media/fileTypeIcon
 *
 * @param {?string} type - The file's MIME type.
 * @returns {React.ElementType}
 *
 * @example
 * ```jsx
 * const Icon = fileTypeIcon( file.type ) ;
 *
 * <Icon aria-hidden="true" className="size-10" />
 * ```
 */
const fileTypeIcon = type =>
{
    const value = type ?? '' ;

    if ( value === 'application/pdf' )
    {
        return MdPictureAsPdf ;
    }

    if ( value.startsWith( 'video/' ) )
    {
        return MdMovie ;
    }

    if ( value.startsWith( 'audio/' ) )
    {
        return MdAudiotrack ;
    }

    return MdInsertDriveFile ;
} ;

export default fileTypeIcon ;
