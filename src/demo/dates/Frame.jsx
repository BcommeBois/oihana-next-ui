/**
 * The box a calendar or a grid sits in, with an optional caption above it.
 *
 * @module demo/dates/Frame
 */
const Frame = ( { caption , children } ) =>
{
    const frame = (
        <div className="w-fit max-w-full overflow-x-auto rounded-box border border-base-300 bg-base-100 p-3 shadow-sm">
            { children }
        </div>
    ) ;

    if ( !caption )
    {
        return frame ;
    }

    return (
        <div className="flex max-w-full flex-col gap-1">
            <span className="text-xs font-medium opacity-60">{ caption }</span>
            { frame }
        </div>
    ) ;
} ;

export default Frame ;
