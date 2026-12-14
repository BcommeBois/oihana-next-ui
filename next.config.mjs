/** @type {import('next').NextConfig} */
const nextConfig =
{
    allowedDevOrigins: process.env.NEXT_ALLOWED_DEV_ORIGINS
        ? process.env.NEXT_ALLOWED_DEV_ORIGINS.split(',').map(origin => origin.trim())
        : [ 'localhost', '127.0.0.1' ],

    devIndicators     :
    {
        appIsrStatus  : false ,
        buildActivity : false ,
        position      : 'bottom-left' ,  // ou 'bottom-left', 'top-right', 'top-left'
    },
    reactCompiler : true ,

    // Next 16.5 writes an `AGENTS.md` at the root on every `next dev`, and
    // writes it back when removed. The library keeps its instructions
    // elsewhere : no generated file at its root.
    agentRules : false ,

    experimental :
    {
        // On by default since 16.5 (`'security'`) : `next dev` and `next build`
        // ask the npm registry whether the installed Next has a known
        // vulnerability, then stop on a prompt in a terminal or fail the
        // build. Upgrades of Next are decided by hand, from the release notes.
        agentUpgrade : false ,
    } ,

    // The PDF writer is Node code on the server : its fonts and streams are read from node_modules, not bundled.
    serverExternalPackages : [ '@react-pdf/renderer' ] ,
    images        :
    {
        // unoptimized    : isArmDev, // 👈 Next no longer handles remote URLs
        formats        : [ 'image/avif', 'image/webp' ],
        remotePatterns :
        [
            {
                protocol: 'https',
                hostname: 'picsum.photos',
            },
            {
                protocol : 'https',
                hostname : 'i.pravatar.cc',
                port     : '',
                pathname : '**',
            },
        ],
    },

    // Generate a build ID based on the current time
    generateBuildId : async () => new Date().getTime().toString() ,

    // Redirections
    redirects : async  () =>
    [
        { source: '/' , destination : '/home' , permanent : true } ,

        // The lab's former addresses : the modules by name, every other page to the components.
        { source: '/lab/:page(barcodes|charts|circulars|grids|kanban|maps|mapsMarkers|mapsModel|mapsPicker|mapsRoutes|mapsZones|metrics|scanField|scanner|scheduler|schedulerModel|schedulerMonth|schedulerSlots|schedulerTimeline|schedulerWeek)' , destination : '/modules/:page' , permanent : true } ,
        { source: '/lab/:path*' , destination : '/components/:path*' , permanent : true } ,
    ],

    // Customize Turbopack
    turbopack:
    {
        rules:
        {
            '*.md':
            {
                loaders : [ 'raw-loader' ] ,
                as      : '*.js' ,
            }
        },
    },
};

export default nextConfig;