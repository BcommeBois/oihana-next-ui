import animation from './animation' ;

/**
 * Labels of the motion demos.
 */
const motions =
{
    animation ,

    reducedMotion :
    {
        fr :
        {
            title   : 'Mouvement réduit' ,
            intro   : 'Pour qui a demandé moins de mouvement au système, les animations de motion ne déplacent plus rien : la position, la taille et les transformations sautent à leur valeur, l’opacité fond toujours (MotionConfig, reducedMotion « user », posé par ApplicationProviders). Les animations écrites sans motion lisent usePrefersReducedMotion.' ,
            how     : 'Pour essayer : outils de développement de Chrome › Rendu › « Émuler la fonctionnalité multimédia CSS prefers-reduced-motion » › reduce, puis Rejouer.' ,
            reduce  : 'Mouvement réduit demandé' ,
            normal  : 'Mouvement normal' ,
            replay  : 'Rejouer' ,
            slide   : 'SlideUp : glisse, ou fond' ,
            left    : 'SlideLeft : glisse, ou fond' ,
            stagger : 'StaggerList : en cascade, ou d’un coup' ,
            items   : [ 'Un' , 'Deux' , 'Trois' , 'Quatre' ] ,
        } ,
        en :
        {
            title   : 'Reduced motion' ,
            intro   : 'For a reader who asked the system for less motion, the motion animations move nothing any more: position, size and transforms jump to their value, opacity still fades (MotionConfig, reducedMotion « user », set by ApplicationProviders). Animations written without motion read usePrefersReducedMotion.' ,
            how     : 'To try it: Chrome developer tools › Rendering › « Emulate CSS media feature prefers-reduced-motion » › reduce, then Replay.' ,
            reduce  : 'Reduced motion asked' ,
            normal  : 'Normal motion' ,
            replay  : 'Replay' ,
            slide   : 'SlideUp: slides, or fades' ,
            left    : 'SlideLeft: slides, or fades' ,
            stagger : 'StaggerList: in cascade, or at once' ,
            items   : [ 'One' , 'Two' , 'Three' , 'Four' ] ,
        } ,
    } ,
} ;

export default motions ;
