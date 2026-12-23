/**
 * The names of the places the map demos draw.
 */
const places =
{
    fr :
    {
        sites :
        {
            rungis        : 'Entrepôt de Rungis' ,
            gennevilliers : 'Entrepôt de Gennevilliers' ,
            bastille      : 'Client : Bastille' ,
            montmartre    : 'Client : Montmartre' ,
            bercy         : 'Client : Bercy' ,
            opera         : 'Bureau : Opéra' ,
        } ,
        types : { CustomerSite : 'Client' , Office : 'Bureau' , Warehouse : 'Entrepôt' } ,
        routes : { north : 'Tournée Nord' , south : 'Tournée Sud' } ,

        zones :
        {
            northWest : 'Secteur Nord-Ouest' ,
            southEast : 'Secteur Sud-Est' ,
            rungis    : 'Rayon de Rungis : 4 km' ,
        } ,
    } ,

    en :
    {
        sites :
        {
            rungis        : 'Rungis warehouse' ,
            gennevilliers : 'Gennevilliers warehouse' ,
            bastille      : 'Customer: Bastille' ,
            montmartre    : 'Customer: Montmartre' ,
            bercy         : 'Customer: Bercy' ,
            opera         : 'Office: Opéra' ,
        } ,
        types : { CustomerSite : 'Customer' , Office : 'Office' , Warehouse : 'Warehouse' } ,
        routes : { north : 'North route' , south : 'South route' } ,
        zones : { northWest : 'North-West area' , southEast : 'South-East area' , rungis : 'Around Rungis: 4 km' } ,
    } ,
} ;

export default places ;
