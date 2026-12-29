import Card from '@/components/Card' ;

/**
 * The armchairs of the demos. Their names are the same in every language.
 */
export const ARMCHAIRS =
[
    { id : 'bergen' , name : 'Bergen' , photo : 'sage-front'       , price : 229 } ,
    { id : 'malmo'  , name : 'Malmö'  , photo : 'terracotta-room'  , price : 179 } ,
    { id : 'aarhus' , name : 'Aarhus' , photo : 'linen-room'       , price : 249 } ,
    { id : 'turku'  , name : 'Turku'  , photo : 'terracotta-front' , price : 199 } ,
    { id : 'visby'  , name : 'Visby'  , photo : 'sage-room'        , price : 219 } ,
    { id : 'odense' , name : 'Odense' , photo : 'linen-front'      , price : 189 } ,
    { id : 'tromso' , name : 'Tromsø' , photo : 'sage-side'        , price : 239 } ,
    { id : 'ystad'  , name : 'Ystad'  , photo : 'terracotta-side'  , price : 169 } ,
] ;

/**
 * An armchair in a card : its photo, its name, and what the demo puts under it.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Under the name : a price, a button.
 * @param {string} props.name
 * @param {string} props.photo - The end of the name of the file.
 * @param {React.ReactNode} [props.title] - In place of the name : a link that holds it.
 */
const ArmchairCard = ( { children , name , photo , title } ) => (
    <Card
        bodyClassName = "gap-2"
        className     = "bg-base-100 shadow-md"
        image         = { <img alt="" className="aspect-square w-full object-cover" src={ `/products/armchair-${ photo }.svg` } /> }
        size          = "sm"
        title         = { title ?? name }
        titleAs       = "h3"
    >
        { children }
    </Card>
) ;

ArmchairCard.displayName = 'ArmchairCard' ;

export default ArmchairCard ;
