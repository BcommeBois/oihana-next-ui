'use client'

import { COLLAPSE , LINK /* , DIVIDER */ } from '../contexts/navigation/types'

import {
    MdOutlineSmartButton as ButtonIcon ,
    MdColorLens          as ColorIcon ,
    MdCalendarMonth      as DatesIcon ,
    MdHome               as HomeIcon ,
    MdDisplaySettings    as DisplayIcon ,
    MdDynamicForm        as FormIcon ,
    MdFeedback           as FeedbackIcon ,
    MdExtension          as ModulesIcon ,
    MdPictureAsPdf       as DocumentsIcon ,
    MdNoteAdd            as DocumentsCreateIcon ,
    MdEditDocument       as DocumentsEditIcon ,
    MdAutoStories        as ScenariosIcon ,
    MdInventory          as PickingIcon ,
    MdLocalShipping      as LogisticsIcon ,
    MdMoveToInbox        as ReceivingIcon ,
    MdFactCheck          as InventoryIcon ,
    MdSpaceDashboard     as DashboardsIcon ,
    MdInsights           as AnalyticsIcon ,
    MdSupportAgent       as CustomersIcon ,
    MdTimeline           as ProjectIcon ,
    MdHandshake          as CrmIcon ,
    MdContacts           as CrmCustomersIcon ,
    MdViewKanban         as CrmPipelineIcon ,
    MdEditCalendar       as CrmPlanningIcon ,
    MdRoute              as CrmMapIcon ,
    MdStorefront         as EcommerceIcon ,
    MdChair              as ProductIcon ,
    MdShoppingCartCheckout as CheckoutIcon ,
    MdReceiptLong        as InvoiceIcon ,
    MdPinDrop            as TrackingIcon ,
    MdGroups             as HrIcon ,
    MdBeachAccess        as LeaveIcon ,
    MdWidgets            as ComponentsIcon ,
    MdTexture            as PatternsIcon ,
    MdTextSnippet        as TypographyIcon ,
    MdFormatSize         as TextSizeIcon ,
    MdTune               as SettingsIcon ,
    MdAccessTime         as TimesIcon ,
} from 'react-icons/md' ;

import { LuSquareMousePointer   as ActionIcon         } from "react-icons/lu";
import { LuListChecks          as AssignmentIcon     } from "react-icons/lu";
import { TbAlertSquareRounded   as AlertIcon          } from "react-icons/tb";
import { TbMap2                 as MapIcon            } from "react-icons/tb";
import { TbQrcode               as BarcodeIcon        } from "react-icons/tb";
import { TbScan                 as ScannerIcon        } from "react-icons/tb";
import { TbForms                as ScanFieldIcon      } from "react-icons/tb";
import { TbMapPin               as MapMarkerIcon      } from "react-icons/tb";
import { TbMapPinCog            as PickerIcon         } from "react-icons/tb";
import { TbRoute                as RouteIcon          } from "react-icons/tb";
import { TbPolygon              as ZoneIcon           } from "react-icons/tb";
import { LuCirclePlus           as FabIcon            } from "react-icons/lu";
import { RxAvatar               as AvatarIcon         } from "react-icons/rx";
import { LuBadgeAlert           as BadgeIcon          } from "react-icons/lu";
import { RiCheckboxFill         as CheckBoxIcon       } from "react-icons/ri";
import { LuListCollapse         as CollapseIcon       } from "react-icons/lu";
import { LuRows3                as AccordionIcon      } from "react-icons/lu";
import { LuSparkles             as EffectIcon         } from "react-icons/lu";
import { CiGrid31               as FlexIcon           } from "react-icons/ci";
import { IoMdGrid               as GridIcon           } from "react-icons/io";
import { FaPager                as HeaderIcon         } from "react-icons/fa6";
import { SlPicture              as ImageIcon          } from "react-icons/sl";
import { MdOndemandVideo        as PlayerIcon         } from "react-icons/md" ;
import { MdMusicNote            as SoundIcon          } from "react-icons/md" ;
import { MdSmartDisplay         as EmbedsIcon         } from "react-icons/md" ;
import { MdArticle              as TextsIcon          } from "react-icons/md" ;
import { MdSearch               as SearchIcon         } from "react-icons/md" ;
import { MdPhotoLibrary         as MediaGalleryIcon   } from "react-icons/md" ;
import { MdPreview              as MediaViewerIcon    } from "react-icons/md" ;
import { MdInterests            as IconsIcon          } from "react-icons/md" ;
import { MdCrop                 as ImageCropperIcon   } from "react-icons/md" ;
import { MdDraw                 as ImageAnnotatorIcon } from "react-icons/md" ;
import { RiInputField           as InputIcon          } from "react-icons/ri" ;
import { MdPermMedia            as MediaIcon          } from "react-icons/md" ;
import { MdAttachFile           as FileInputIcon      } from "react-icons/md" ;
import { MdCloudUpload          as DropzoneIcon       } from "react-icons/md" ;
import { MdAddAPhoto            as PhotoIcon          } from "react-icons/md" ;
import { TbInfinity             as InfiniteScrollIcon } from "react-icons/tb";
import { LuLayoutDashboard      as LayoutIcon         } from "react-icons/lu";
import { TbLayoutKanban         as KanbanIcon         } from "react-icons/tb";
import { TbCalendarEvent        as SchedulerIcon      } from "react-icons/tb";
import { TbListDetails          as AgendaIcon         } from "react-icons/tb";
import { TbBraces               as SchemaIcon         } from "react-icons/tb";
import { TbCalendarWeek         as WeekIcon           } from "react-icons/tb";
import { TbChartGridDots        as TimelineIcon       } from "react-icons/tb";
import { TbCalendarPlus         as SlotsIcon          } from "react-icons/tb";
import { TbChartHistogram       as ChartIcon          } from "react-icons/tb";
import { TbChartDonut           as ChartCircularIcon  } from "react-icons/tb";
import { TbChartGridDots        as ChartGridIcon      } from "react-icons/tb";
import { TbGauge                as MetricsIcon        } from "react-icons/tb";
import { CiBoxList              as ListIcon           } from "react-icons/ci";
import { LuListTree             as TreeIcon           } from "react-icons/lu";
import { RiProgress7Line        as LoadingIcon        } from "react-icons/ri";
import { BsFillMarkdownFill     as MarkdownIcon       } from 'react-icons/bs' ;
import { GiDominoMask           as MaskIcon           } from "react-icons/gi";
import { RiLayoutMasonryFill    as MasonryIcon        } from "react-icons/ri";
import { TbCarouselHorizontal   as CarouselIcon       } from "react-icons/tb";
import { TbSlashes             as BreadcrumbsIcon    } from "react-icons/tb";
import { TbLayoutBottombar     as DockIcon           } from "react-icons/tb";
import { TfiLayoutMenuSeparated as MenuIcon           } from "react-icons/tfi" ;
import { LuLayoutPanelTop       as MegamenuIcon       } from "react-icons/lu";
import { SiDialogflow           as ModalIcon          } from "react-icons/si";
import { MdAnimation            as MotionIcon         } from "react-icons/md";
import { BiFoodMenu             as NavigationIcon     } from "react-icons/bi";
import { MdOutlineNetworkWifi   as NetworkIcon        } from "react-icons/md";
import { MdCloudOff             as OfflineIcon        } from "react-icons/md";
import { MdOutbox               as OutboxIcon         } from "react-icons/md";
import { MdOutlineInventory2    as OfflineStoreIcon   } from "react-icons/md";
import { TfiLayoutMenu          as PaginationIcon     } from "react-icons/tfi";
import { TbLayoutSidebar        as SidebarIcon        } from "react-icons/tb";
import { TbLayoutSidebarRightExpand as PanelIcon      } from "react-icons/tb";
import { TbLayoutNavbar             as TabsIcon       } from "react-icons/tb";
import { TbBadgeFilled              as IndicatorIcon  } from "react-icons/tb";
import { TbCards                    as CardIcon       } from "react-icons/tb";
import { TbPackageOff               as EmptyStateIcon } from "react-icons/tb";
import { TbChartBar                 as StatIcon       } from "react-icons/tb";
import { TbListNumbers              as StepsIcon      } from "react-icons/tb";
import { TbTimeline                 as ChronologyIcon } from "react-icons/tb";
import { TbGridDots                 as CellGridIcon   } from "react-icons/tb";
import { FaBarsProgress         as ProgressIcon       } from "react-icons/fa6";
import { RiProgress5Line        as RadialProgressIcon } from "react-icons/ri";
import { IoMdRadioButtonOn      as RadioIcon          } from "react-icons/io";
import { TbHandFinger           as ChoosePickerIcon   } from "react-icons/tb";
import { MdOutlineFactCheck     as ChoicesIcon        } from "react-icons/md";
import { TbFilter               as FilterCriterionIcon } from "react-icons/tb";
import { LuSlidersHorizontal    as RangeIcon          } from "react-icons/lu";
import { MdOutlineStarRate      as RatingIcon         } from "react-icons/md";
import { VscListSelection       as SelectIcon         } from "react-icons/vsc" ;
import { LuRectangleHorizontal  as SkeletonIcon       } from "react-icons/lu";
import { FaSpinner              as SpinnerIcon        } from "react-icons/fa";
import { GrStatusPlaceholder    as StatusIcon         } from "react-icons/gr";
import { LuTable                as TableIcon          } from "react-icons/lu";
import { BsTextareaResize       as TextAreaIcon       } from "react-icons/bs" ;
import { TiMessages             as ToastIcon          } from "react-icons/ti" ;
import { TbWaveSine             as SignalIcon         } from "react-icons/tb" ;
import { LuMessageSquareText    as TooltipIcon        } from "react-icons/lu";
import { FaToggleOn             as ToggleIcon         } from "react-icons/fa";

const navigation =
[
    { id : 'home' , type  : LINK  , Icon  : HomeIcon , path  : '/home' } ,
    {
        id        : 'components' ,
        type      : COLLAPSE ,
        Icon      : ComponentsIcon ,
        className : 'gap-1' ,
        items     :
        [
            {
                id   : 'actions'   ,
                type : COLLAPSE    ,
                Icon : ActionIcon ,
                items :
                [
                    { id : 'buttons'     , type : LINK  , Icon : ButtonIcon     , path  : '/components/buttons'     } ,
                    { id : 'fab'         , type : LINK  , Icon : FabIcon        , path  : '/components/fab'         } ,
                    { id : 'modals'      , type : LINK  , Icon : ModalIcon      , path  : '/components/modals'      } ,
                    { id : 'panels'      , type : LINK  , Icon : PanelIcon      , path  : '/components/panels'      } ,
                    { id : 'assignments' , type : LINK  , Icon : AssignmentIcon , path  : '/components/assignments' } ,
                ]
            } ,
            {
                id   : 'layouts'   ,
                type : COLLAPSE    ,
                Icon : LayoutIcon ,
                items :
                [
                    { id : 'flex'           , type : LINK  , Icon : FlexIcon           , path  : '/components/flex'           } ,
                    { id : 'grid'           , type : LINK  , Icon : GridIcon           , path  : '/components/grid'           } ,
                    { id : 'carousel'       , type : LINK  , Icon : CarouselIcon       , path  : '/components/carousel'       } ,
                    { id : 'masonry'        , type : LINK  , Icon : MasonryIcon        , path  : '/components/masonry'        } ,
                    { id : 'infiniteScroll' , type : LINK  , Icon : InfiniteScrollIcon , path  : '/components/infiniteScroll' } ,
                    { id : 'layout'         , type : LINK  , Icon : LayoutIcon         , path  : '/components/layout'         } ,
                    { id : 'collapse'       , type : LINK  , Icon : CollapseIcon       , path  : '/components/collapse'       } ,
                    { id : 'accordion'      , type : LINK  , Icon : AccordionIcon      , path  : '/components/accordion'      } ,
                    { id : 'table'          , type : LINK  , Icon : TableIcon          , path  : '/components/table'          } ,
                    { id : 'tree'           , type : LINK  , Icon : TreeIcon           , path  : '/components/tree'           } ,
                    { id : 'patterns'       , type : LINK  , Icon : PatternsIcon       , path  : '/components/patterns'       } ,
                ]
            } ,
            {
                id   : 'display'   ,
                type : COLLAPSE    ,
                Icon : DisplayIcon ,
                items :
                [
                    { id : 'avatars'    , type : LINK  , Icon : AvatarIcon     , path  : '/components/avatars'    } ,
                    { id : 'badges'     , type : LINK  , Icon : BadgeIcon      , path  : '/components/badges'     , badge : { label : '3' , color : 'primary' , size : 'sm' } } ,
                    { id : 'card'       , type : LINK  , Icon : CardIcon       , path  : '/components/card'       } ,
                    { id : 'effects'    , type : LINK  , Icon : EffectIcon     , path  : '/components/effects'    } ,
                    { id : 'emptyState' , type : LINK  , Icon : EmptyStateIcon , path  : '/components/emptyState' } ,
                    { id : 'icons'      , type : LINK  , Icon : IconsIcon      , path  : '/components/icons'      } ,
                    { id : 'indicator'  , type : LINK  , Icon : IndicatorIcon  , path  : '/components/indicator'  } ,
                    { id : 'lists'      , type : LINK  , Icon : ListIcon       , path  : '/components/lists'      } ,
                    { id : 'masks'      , type : LINK  , Icon : MaskIcon       , path  : '/components/masks'      } ,
                    { id : 'markdown'   , type : LINK  , Icon : MarkdownIcon   , path  : '/components/markdown'   } ,
                    { id : 'typography' , type : LINK  , Icon : TypographyIcon , path  : '/components/typography' } ,
                    { id : 'textSize'   , type : LINK  , Icon : TextSizeIcon   , path  : '/components/textSize'   } ,
                    { id : 'settings'   , type : LINK  , Icon : SettingsIcon   , path  : '/components/settings'   } ,
                    { id : 'motion'     , type : LINK  , Icon : MotionIcon     , path  : '/components/motion'     } ,
                    { id : 'headers'    , type : LINK  , Icon : HeaderIcon     , path  : '/components/headers'    } ,
                    { id : 'network'    , type : LINK  , Icon : NetworkIcon    , path  : '/components/network'    } ,
                    { id : 'stat'       , type : LINK  , Icon : StatIcon       , path  : '/components/stat'       } ,
                    { id : 'steps'      , type : LINK  , Icon : StepsIcon      , path  : '/components/steps'      } ,
                    { id : 'timeline'   , type : LINK  , Icon : ChronologyIcon , path  : '/components/timeline'   } ,
                    { id : 'status'     , type : LINK  , Icon : StatusIcon     , path  : '/components/status'     } ,
                    { id : 'cellGrid'   , type : LINK  , Icon : CellGridIcon   , path  : '/components/cellGrid'   } ,
                ]
            } ,
            {
                id   : 'navigation'   ,
                type : COLLAPSE       ,
                Icon : NavigationIcon ,
                items :
                [
                    { id : 'breadcrumbs' , type : LINK  , Icon : BreadcrumbsIcon , path  : '/components/breadcrumbs' } ,
                    { id : 'dock'        , type : LINK  , Icon : DockIcon        , path  : '/components/dock'        } ,
                    { id : 'pagination'  , type : LINK  , Icon : PaginationIcon  , path  : '/components/pagination'  } ,
                    { id : 'menus'       , type : LINK  , Icon : MenuIcon        , path  : '/components/menus'       } ,
                    { id : 'megamenu'    , type : LINK  , Icon : MegamenuIcon    , path  : '/components/megamenu'    } ,
                    { id : 'search'      , type : LINK  , Icon : SearchIcon      , path  : '/components/search'      } ,
                    { id : 'sidebar'     , type : LINK  , Icon : SidebarIcon     , path  : '/components/sidebar'     } ,
                    { id : 'tabs'        , type : LINK  , Icon : TabsIcon        , path  : '/components/tabs'        } ,
                ]
            } ,
            {
                id   : 'feedback'   ,
                type : COLLAPSE    ,
                Icon : FeedbackIcon ,
                items :
                [
                    { id : 'alerts'         , type : LINK  , Icon : AlertIcon          , path  : '/components/alerts'         } ,
                    { id : 'loading'        , type : LINK  , Icon : LoadingIcon        , path  : '/components/loading'        } ,
                    { id : 'progress'       , type : LINK  , Icon : ProgressIcon       , path  : '/components/progress'       } ,
                    { id : 'radialProgress' , type : LINK  , Icon : RadialProgressIcon , path  : '/components/radialProgress' } ,
                    { id : 'skeleton'       , type : LINK  , Icon : SkeletonIcon       , path  : '/components/skeleton'       } ,
                    { id : 'spinners'       , type : LINK  , Icon : SpinnerIcon        , path  : '/components/spinners'       } ,
                    { id : 'toasts'         , type : LINK  , Icon : ToastIcon          , path  : '/components/toasts'         } ,
                    { id : 'tooltips'       , type : LINK  , Icon : TooltipIcon        , path  : '/components/tooltips'       } ,
                    { id : 'signals'        , type : LINK  , Icon : SignalIcon         , path  : '/components/signals'        } ,
                ]
            } ,
            {
                id   : 'form'   ,
                type : COLLAPSE    ,
                Icon : FormIcon ,
                items :
                [
                    { id : 'checkboxes' , type : LINK  , Icon : CheckBoxIcon  , path  : '/components/checkboxes' } ,
                    { id : 'choices'    , type : LINK  , Icon : ChoicesIcon   , path  : '/components/choices'    } ,
                    { id : 'colors'     , type : LINK  , Icon : ColorIcon     , path  : '/components/colors'     } ,
                    { id : 'dates'      , type : LINK  , Icon : DatesIcon     , path  : '/components/dates'      } ,
                    { id : 'filters'    , type : LINK  , Icon : FilterCriterionIcon , path  : '/components/filters' } ,
                    { id : 'times'      , type : LINK  , Icon : TimesIcon     , path  : '/components/times'      } ,
                    { id : 'inputs'     , type : LINK  , Icon : InputIcon     , path  : '/components/inputs'     } ,
                    { id : 'pickers'    , type : LINK  , Icon : ChoosePickerIcon , path  : '/components/pickers'    } ,
                    { id : 'radios'     , type : LINK  , Icon : RadioIcon     , path  : '/components/radios'     } ,
                    { id : 'ranges'     , type : LINK  , Icon : RangeIcon     , path  : '/components/ranges'     } ,
                    { id : 'rating'     , type : LINK  , Icon : RatingIcon    , path  : '/components/rating'     } ,
                    { id : 'selects'    , type : LINK  , Icon : SelectIcon    , path  : '/components/selects'    } ,
                    { id : 'textareas'  , type : LINK  , Icon : TextAreaIcon  , path  : '/components/textareas'  } ,
                    { id : 'toggles'    , type : LINK  , Icon : ToggleIcon    , path  : '/components/toggles'    } ,
                ]
            } ,
        ]
    } ,
    {
        id        : 'media' ,
        type      : COLLAPSE ,
        Icon      : MediaIcon ,
        className : 'gap-1' ,
        items     :
        [
            { id : 'images'    , type : LINK , Icon : ImageIcon     , path : '/components/images'    } ,
            { id : 'players'   , type : LINK , Icon : PlayerIcon    , path : '/components/players'   } ,
            { id : 'sounds'    , type : LINK , Icon : SoundIcon     , path : '/components/sounds'    } ,
            { id : 'embeds'    , type : LINK , Icon : EmbedsIcon    , path : '/components/embeds'    } ,
            { id : 'texts'     , type : LINK , Icon : TextsIcon     , path : '/components/texts'     } ,
            { id : 'mediaGallery' , type : LINK , Icon : MediaGalleryIcon , path : '/components/mediaGallery' } ,
            { id : 'mediaViewer' , type : LINK , Icon : MediaViewerIcon , path : '/components/mediaViewer' } ,
            { id : 'imageCropper' , type : LINK , Icon : ImageCropperIcon , path : '/components/imageCropper' } ,
            { id : 'imageAnnotator' , type : LINK , Icon : ImageAnnotatorIcon , path : '/components/imageAnnotator' } ,
            { id : 'photo'     , type : LINK , Icon : PhotoIcon     , path : '/components/photo'     } ,
            { id : 'fileInput' , type : LINK , Icon : FileInputIcon , path : '/components/fileInput' } ,
            { id : 'dropzone'  , type : LINK , Icon : DropzoneIcon  , path : '/components/dropzone'  } ,
        ]
    } ,
    {
        id        : 'modules' ,
        type      : COLLAPSE ,
        Icon      : ModulesIcon ,
        className : 'gap-1' ,
        items     :
        [
            {
                id   : 'codes'     ,
                type : COLLAPSE    ,
                Icon : BarcodeIcon ,
                items :
                [
                    { id : 'barcodes'  , type : LINK  , Icon : BarcodeIcon   , path  : '/modules/barcodes'  } ,
                    { id : 'scanner'   , type : LINK  , Icon : ScannerIcon   , path  : '/modules/scanner'   } ,
                    { id : 'scanField' , type : LINK  , Icon : ScanFieldIcon , path  : '/modules/scanField' } ,
                ]
            } ,
            {
                id   : 'documents'   ,
                type : COLLAPSE      ,
                Icon : DocumentsIcon ,
                items :
                [
                    { id : 'documentsView'   , type : LINK , Icon : DocumentsIcon       , path : '/modules/documents'       } ,
                    { id : 'documentsCreate' , type : LINK , Icon : DocumentsCreateIcon , path : '/modules/documentsCreate' } ,
                    { id : 'documentsEdit'   , type : LINK , Icon : DocumentsEditIcon   , path : '/modules/documentsEdit'   } ,
                ]
            } ,
            {
                id   : 'maps'   ,
                type : COLLAPSE ,
                Icon : MapIcon  ,
                items :
                [
                    { id : 'mapsView'    , type : LINK  , Icon : MapIcon        , path  : '/modules/maps'        } ,
                    { id : 'mapsMarkers' , type : LINK  , Icon : MapMarkerIcon  , path  : '/modules/mapsMarkers' } ,
                    { id : 'mapsPicker'  , type : LINK  , Icon : PickerIcon     , path  : '/modules/mapsPicker'  } ,
                    { id : 'mapsRoutes'  , type : LINK  , Icon : RouteIcon      , path  : '/modules/mapsRoutes'  } ,
                    { id : 'mapsZones'   , type : LINK  , Icon : ZoneIcon       , path  : '/modules/mapsZones'   } ,
                    { id : 'mapsModel'   , type : LINK  , Icon : SchemaIcon     , path  : '/modules/mapsModel'   } ,
                ]
            } ,
            {
                id   : 'kanban'   ,
                type : COLLAPSE   ,
                Icon : KanbanIcon ,
                items :
                [
                    { id : 'kanbanBoard' , type : LINK  , Icon : KanbanIcon , path  : '/modules/kanban' } ,
                ]
            } ,
            {
                id   : 'scheduler'   ,
                type : COLLAPSE      ,
                Icon : SchedulerIcon ,
                items :
                [
                    { id : 'schedulerAgenda' , type : LINK  , Icon : AgendaIcon , path  : '/modules/scheduler'      } ,
                    { id : 'schedulerWeek'   , type : LINK  , Icon : WeekIcon      , path  : '/modules/schedulerWeek'  } ,
                    { id : 'schedulerMonth'  , type : LINK  , Icon : SchedulerIcon , path  : '/modules/schedulerMonth' } ,
                    { id : 'schedulerTimeline' , type : LINK , Icon : TimelineIcon  , path  : '/modules/schedulerTimeline' } ,
                    { id : 'schedulerSlots'  , type : LINK  , Icon : SlotsIcon     , path  : '/modules/schedulerSlots' } ,
                    { id : 'schedulerModel'  , type : LINK  , Icon : SchemaIcon    , path  : '/modules/schedulerModel' } ,
                ]
            } ,
            {
                id   : 'charts'  ,
                type : COLLAPSE  ,
                Icon : ChartIcon ,
                items :
                [
                    { id : 'chartsCartesian' , type : LINK  , Icon : ChartIcon         , path  : '/modules/charts'    } ,
                    { id : 'chartsCirculars' , type : LINK  , Icon : ChartCircularIcon , path  : '/modules/circulars' } ,
                    { id : 'chartsGrids'     , type : LINK  , Icon : ChartGridIcon     , path  : '/modules/grids'     } ,
                    { id : 'chartsMetrics'   , type : LINK  , Icon : MetricsIcon       , path  : '/modules/metrics'   } ,
                ]
            } ,
            {
                id   : 'offline'   ,
                type : COLLAPSE    ,
                Icon : OfflineIcon ,
                items :
                [
                    { id : 'outbox'       , type : LINK , Icon : OutboxIcon       , path : '/modules/outbox'       } ,
                    { id : 'offlineStore' , type : LINK , Icon : OfflineStoreIcon , path : '/modules/offlineStore' } ,
                ]
            } ,
        ]
    } ,
    {
        id        : 'scenarios' ,
        type      : COLLAPSE ,
        Icon      : ScenariosIcon ,
        className : 'gap-1' ,
        items     :
        [
            {
                id   : 'crm'   ,
                type : COLLAPSE ,
                Icon : CrmIcon  ,
                items :
                [
                    { id : 'crmCustomers' , type : LINK  , Icon : CrmCustomersIcon , path  : '/scenarios/crm/customers' } ,
                    { id : 'crmPipeline'  , type : LINK  , Icon : CrmPipelineIcon  , path  : '/scenarios/crm/pipeline'  } ,
                    { id : 'crmPlanning'  , type : LINK  , Icon : CrmPlanningIcon  , path  : '/scenarios/crm/planning'  } ,
                    { id : 'crmMap'       , type : LINK  , Icon : CrmMapIcon       , path  : '/scenarios/crm/map'       } ,
                ]
            } ,
            {
                id   : 'dashboards'   ,
                type : COLLAPSE       ,
                Icon : DashboardsIcon ,
                items :
                [
                    { id : 'analytics' , type : LINK  , Icon : AnalyticsIcon , path  : '/scenarios/dashboards/analytics' } ,
                    { id : 'customers' , type : LINK  , Icon : CustomersIcon , path  : '/scenarios/dashboards/customers' } ,
                    { id : 'project'   , type : LINK  , Icon : ProjectIcon   , path  : '/scenarios/dashboards/project'   } ,
                ]
            } ,
            {
                id   : 'ecommerce'   ,
                type : COLLAPSE      ,
                Icon : EcommerceIcon ,
                items :
                [
                    { id : 'product'  , type : LINK  , Icon : ProductIcon  , path  : '/scenarios/ecommerce/product'  } ,
                    { id : 'checkout' , type : LINK  , Icon : CheckoutIcon , path  : '/scenarios/ecommerce/checkout' } ,
                    { id : 'tracking' , type : LINK  , Icon : TrackingIcon , path  : '/scenarios/ecommerce/tracking' } ,
                    { id : 'invoice'  , type : LINK  , Icon : InvoiceIcon  , path  : '/scenarios/ecommerce/invoice'  } ,
                ]
            } ,
            {
                id   : 'logistics'   ,
                type : COLLAPSE      ,
                Icon : LogisticsIcon ,
                items :
                [
                    { id : 'picking'   , type : LINK  , Icon : PickingIcon   , path  : '/scenarios/logistics/picking'   } ,
                    { id : 'receiving' , type : LINK  , Icon : ReceivingIcon , path  : '/scenarios/logistics/receiving' } ,
                    { id : 'inventory' , type : LINK  , Icon : InventoryIcon , path  : '/scenarios/logistics/inventory' } ,
                ]
            } ,
            {
                id   : 'hr'     ,
                type : COLLAPSE ,
                Icon : HrIcon   ,
                items :
                [
                    { id : 'leave' , type : LINK , Icon : LeaveIcon , path : '/scenarios/hr/leave' } ,
                ]
            } ,
        ]
    } ,
]

export default navigation ;