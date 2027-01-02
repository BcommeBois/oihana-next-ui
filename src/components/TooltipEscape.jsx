'use client' ;

import useTooltipEscape from '../hooks/useTooltipEscape' ;

/**
 * Draws nothing : it lets `Tooltip`, which a server can render, be closed with Escape.
 *
 * @module components/TooltipEscape
 */
const TooltipEscape = () =>
{
    useTooltipEscape() ;

    return null ;
} ;

TooltipEscape.displayName = 'TooltipEscape' ;

export default TooltipEscape ;
