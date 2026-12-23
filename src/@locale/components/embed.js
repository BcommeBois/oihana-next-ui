/**
 * Default copy of a video or a sound of another site (`components/players/MediaEmbed`).
 *
 * `{0}` is the name of the service, except in `playOn`, where the title comes first.
 * `notice` is what the reader agrees to by pressing Play, `noticeAdvertising` the
 * same for a service whose trackers are used for advertising too.
 */
const embed =
{
    fr :
    {
        newTab            : 'nouvel onglet' ,
        notice            : 'En lançant la lecture, vous acceptez que {0} dépose des traceurs.' ,
        noticeAdvertising : 'En lançant la lecture, vous acceptez que {0} dépose des traceurs, y compris publicitaires.' ,
        offline           : 'Pas de connexion : la lecture ne peut pas commencer.' ,
        play              : 'Lire' ,
        playHere          : 'Lire sur {0}' ,
        playOn            : 'Lire « {0} » sur {1}' ,
        policy            : 'Sa politique de confidentialité' ,
        refused           : 'Vous n’avez pas accepté les traceurs de {0} : la lecture se fait sur son site.' ,
        view              : 'Voir sur {0}' ,
    } ,

    en :
    {
        newTab            : 'new tab' ,
        notice            : 'By pressing Play, you agree that {0} stores trackers on your device.' ,
        noticeAdvertising : 'By pressing Play, you agree that {0} stores trackers on your device, for advertising too.' ,
        offline           : 'No connection : it cannot start.' ,
        play              : 'Play' ,
        playHere          : 'Play on {0}' ,
        playOn            : 'Play “{0}” on {1}' ,
        policy            : 'Its privacy policy' ,
        refused           : 'You have not agreed to the trackers of {0} : it plays on its own site.' ,
        view              : 'See it on {0}' ,
    } ,
} ;

export default embed ;
