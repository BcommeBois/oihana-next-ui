const autoComplete =
{
    fr :
    {
        title  : 'Les propositions du navigateur (`autoComplete`)' ,
        text   : 'Écrivez un mot dans les trois champs, puis envoyez : la page se recharge. Cliquez ensuite dans chaque champ : seule la ville doit proposer ce mot.' ,
        name   : { label : 'Nom'       , helper : 'Par défaut : rien n’est proposé.' } ,
        weight : { label : 'Poids (g)' , helper : 'Par défaut : rien n’est proposé.' } ,
        city   : { label : 'Ville'     , helper : 'autoComplete="on" : le navigateur propose ce qui a déjà été écrit.' } ,
        send   : 'Envoyer' ,
    } ,

    en :
    {
        title  : 'The suggestions of the browser (`autoComplete`)' ,
        text   : 'Write a word in the three fields, then send: the page reloads. Click in each field again: only the city should offer that word.' ,
        name   : { label : 'Name'       , helper : 'By default: nothing is offered.' } ,
        weight : { label : 'Weight (g)' , helper : 'By default: nothing is offered.' } ,
        city   : { label : 'City'       , helper : 'autoComplete="on": the browser offers what was written before.' } ,
        send   : 'Send' ,
    } ,
} ;

export default autoComplete ;
