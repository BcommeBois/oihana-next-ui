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
            intro   : 'Pour qui a demandé moins d’animations, sur l’appareil ou ici, rien ne se déplace plus dans la page : seuls les signes d’attente continuent. Les animations de motion ne déplacent plus rien : la position, la taille et les transformations sautent à leur valeur, l’opacité fond toujours (MotionConfig, posé par ApplicationProviders). Les animations écrites sans motion lisent usePrefersReducedMotion.' ,
            how     : 'Allumez « Moins d’animations », puis touchez Rejouer. Pour imiter l’appareil : outils de développement de Chrome › Rendu › « Émuler la fonctionnalité multimédia CSS prefers-reduced-motion » › reduce. L’interrupteur est alors allumé et grisé.' ,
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
            intro   : 'For a reader who asked for less motion, on the device or here, nothing travels in the page any more: only what says to wait goes on. The motion animations move nothing any more: position, size and transforms jump to their value, opacity still fades (MotionConfig, set by ApplicationProviders). Animations written without motion read usePrefersReducedMotion.' ,
            how     : 'Switch « Less motion » on, then Replay. To act as the device: Chrome developer tools › Rendering › « Emulate CSS media feature prefers-reduced-motion » › reduce. The switch is then on, and cannot be changed.' ,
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
