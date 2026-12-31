/**
 * The themes the icons are put in, by the words of their names. `react-icons` has
 * none. An icon may be in several, or in none.
 *
 * @module helpers/icons/iconThemes
 */

import
{
    LuBriefcase , LuBuilding2 , LuCar , LuChartColumn , LuClock , LuCloudSun , LuFileText , LuHeartPulse , LuHouse , LuImage ,
    LuLeaf , LuMessageCircle , LuMonitor , LuMoveRight , LuShieldCheck , LuShoppingCart , LuTrophy , LuUsers , LuUtensils , LuWrench ,
} from 'react-icons/lu' ;

/**
 * @typedef {Object} IconTheme
 * @property {string}            id
 * @property {React.ElementType} [icon]
 * @property {React.ReactNode}   [label] - Defaults to the i18n `themes.{ id }` key of the picker.
 * @property {string}            words   - The English words, the most telling first, with spaces between.
 */

/** @type {IconTheme[]} */
export const ICON_THEMES =
[
    { id : 'home' , icon : LuHouse , words : 'home house door bed bedroom sofa couch armchair chair lamp bath bathtub shower toilet kitchen oven microwave refrigerator fridge fence garage window blinds stairs furniture living household wash washing roof chimney doorbell yard deck balcony fireplace heater fan curtains wardrobe' } ,
    { id : 'places' , icon : LuBuilding2 , words : 'building buildings city apartment apartments store shop storefront school university church mosque synagogue hospital hotel factory warehouse bank museum castle landmark monument office tower stadium lighthouse map maps pin place location compass globe earth world signpost tent camping bridge tunnel' } ,
    { id : 'commerce' , icon : LuShoppingCart , words : 'shopping cart basket bag shop store storefront tag tags sell price receipt invoice discount percent percentage gift barcode qr package credit card wallet money cash coin coins bank banknote dollar euro pound yen rupee bitcoin currency payment payments sale savings piggy loyalty voucher coupon exchange' } ,
    { id : 'transport' , icon : LuCar , words : 'car cars truck van bus bike bicycle motorcycle motorbike scooter moped train tram subway railway metro plane airplane flight takeoff landing helicopter boat ship ferry sailboat anchor taxi traffic road route directions fuel gas parking garage steering wheel tire caravan tractor ambulance shipping delivery luggage suitcase transit transfer airport ev rocket' } ,
    { id : 'people' , icon : LuUsers , words : 'user users person people man woman men women male female child children baby kid family group groups friends contact contacts account face smile laugh frown happy sad mood emoji hand hands handshake thumb thumbs finger body walk walking run running standing accessibility accessible wheelchair crown gender' } ,
    { id : 'work' , icon : LuBriefcase , words : 'briefcase work business office badge id presentation projector meeting task tasks todo kanban project strategy contract signature stamp desk board clipboard organization hierarchy education graduation school certificate award lightbulb bulb idea puzzle target goal' } ,
    { id : 'time' , icon : LuClock , words : 'calendar clock time timer alarm watch hourglass stopwatch date day week month year history schedule event today snooze timeline sunrise sunset' } ,
    { id : 'communication' , icon : LuMessageCircle , words : 'mail email message messages chat chats comment comments phone call telephone envelope inbox send bell notification notifications megaphone bullhorn announcement speech bubble forum contact rss at postcard mailbox share reply quote voicemail fax bullhorn' } ,
    { id : 'files' , icon : LuFileText , words : 'file files folder folders document documents article archive clipboard note notes notebook book books bookmark bookmarks page pages paper paperclip attachment attach newspaper journal library printer print scan save floppy download upload copy paste pdf csv zip' } ,
    { id : 'media' , icon : LuImage , words : 'image images photo photos picture camera video movie film clapperboard music audio headphones headset headphone microphone mic speaker volume play pause player record radio album playlist gallery podcast guitar piano instrument theater ticket palette brush paint tv television cast subtitles' } ,
    { id : 'devices' , icon : LuMonitor , words : 'computer laptop desktop monitor screen tablet phone smartphone mobile device devices keyboard mouse printer server database hdd disk drive usb bluetooth wifi router cpu chip memory battery plug power cable webcam tv watch cloud code terminal bug robot bot network antenna satellite' } ,
    { id : 'tools' , icon : LuWrench , words : 'tool tools wrench hammer screwdriver drill saw axe pickaxe shovel gear settings setting cog cogs construction build engineering ruler scissors knife pen pencil edit eraser magnet paint roller bucket ladder nut bolt screw toolbox repair plumbing carpenter handyman sliders adjustments tune filter flashlight' } ,
    { id : 'security' , icon : LuShieldCheck , words : 'shield lock unlock key keys password fingerprint security secure safe vault guard police eye visibility warning danger alert emergency fire extinguisher siren privacy verified ban cctv helmet' } ,
    { id : 'charts' , icon : LuChartColumn , words : 'chart charts graph analytics statistics stats trending trend activity pie gauge speedometer dashboard kanban table spreadsheet calculator math percent sum sigma report presentation diagram flow axis' } ,
    { id : 'nature' , icon : LuLeaf , words : 'leaf leaves tree trees forest plant flower rose clover seedling sprout grass grain wheat mountain mountains water wave waves droplet drop fire flame campfire fish bird dog cat paw pet pets rabbit horse cow pig bee bug butterfly spider snail turtle feather egg bone shell wood log logs eco nature recycle recycling earth agriculture garden park beach acorn mushroom' } ,
    { id : 'weather' , icon : LuCloudSun , words : 'sun moon sunny cloud clouds cloudy rain rainy snow snowy snowflake snowing wind windy storm thunderstorm lightning tornado hurricane fog haze temperature thermometer umbrella rainbow weather humidity sunrise sunset night star stars' } ,
    { id : 'food' , icon : LuUtensils , words : 'food utensils restaurant fork knife spoon plate bowl soup pizza burger hamburger sandwich hotdog bread croissant cake cookie candy ice icecream donut popcorn egg cheese milk meat beef fish salad carrot apple banana cherry grape lemon citrus orange pepper coffee cup mug tea drink glass wine beer bottle cocktail martini chef cooking kitchen dining grill meal lunch dinner breakfast' } ,
    { id : 'health' , icon : LuHeartPulse , words : 'heart health medical medicine medication hospital doctor nurse stethoscope pill pills capsule tablets syringe vaccine vaccines bandage ambulance heartbeat pulse thermometer dna virus bacteria microscope flask tooth dental brain lungs bone eye ear glasses wheelchair mask sick hygiene sanitizer wash soap spa' } ,
    { id : 'leisure' , icon : LuTrophy , words : 'sport sports ball football soccer basketball baseball volleyball tennis golf rugby hockey cricket bowling trophy medal award game games gamepad controller dice chess puzzle joystick casino toy toys balloon party confetti celebration cake gift pool swim swimming surfing ski skiing skateboard skating kayaking sailing hiking gym dumbbell barbell bike tent beach ticket ferris carnival fishing' } ,
    { id : 'arrows' , icon : LuMoveRight , words : 'arrow arrows chevron chevrons caret triangle move moving turn corner refresh rotate rotation reload redo undo repeat shuffle swap switch sync expand collapse maximize minimize exit enter login logout import export forward back backward backspace pointer cursor direction' } ,
] ;
