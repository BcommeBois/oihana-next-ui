/**
 * The viewer `UploadQueue` and `FileDropzone` open their files in, for their
 * `preview` option. It is only read when the first file is pressed.
 *
 * The lists do not import it themselves : it brings the PDF reader, and an
 * application that only sends files would have to install `react-pdf`.
 *
 * @module components/media/preview/filesViewer
 *
 * @returns {Promise<{ default : React.ElementType }>}
 *
 * @example
 * ```jsx
 * import filesViewer from 'oihana-next-ui/components/media/preview/filesViewer' ;
 *
 * <UploadQueue preview={ filesViewer } queue={ queue } />
 * ```
 */
const filesViewer = () => import( '../gallery/GalleryViewer' ) ;

export default filesViewer ;
