'use client' ;

import TextArea from './TextArea' ;

import Markdown from '../typography/Markdown' ;
import Tabs     from '../tabs/Tabs' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import cn       from '../../themes/helpers/cn' ;

import { FIELD_TITLE_CLASS } from '../../themes/components/fieldMessage' ;
import useValue from '../../hooks/useValue' ;

/**
 * TextArea with Markdown preview.
 *
 * Supports both uncontrolled (`defaultValue`) and controlled
 * (`value` + `onChange`) modes : in controlled mode the parent value
 * drives the editor **and** the preview, so a wrapper can swap the
 * content externally (e.g. `I18nTextAreaMarkdown` switching languages).
 *
 * @param {Object} props
 * @param {boolean} [props.showPreview=true] - Show Markdown preview
 * @param {string} [props.previewPosition='right'] - 'right', 'bottom', 'tab'
 * @param {import('../typography/Markdown').default} [props.markdownProps] - Props passed to Markdown component
 * @param {string} [props.defaultValue] - Default value (uncontrolled mode)
 * @param {string} [props.value] - Controlled value
 * @param {Function} [props.onChange] - Change handler (`(string) => void`)
 * @param {string} [props.path='components.input.preview'] - i18n path the texts of the preview are read from ; in English otherwise.
 * @param {Object} props.rest - Other props passed to TextArea
 */
const TextAreaMarkdown =
({
    showPreview = true,
    previewPosition = 'right',
    markdownProps = /** @type {any} */ ({}) ,
    defaultValue ,
    value : valueFromProps ,
    onChange : onChangeFromProps ,
    path = 'components.input.preview',
    ref,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const nothing = labels.markdown ?? '*Nothing to preview*' ;
    const title   = labels.title    ?? 'Preview' ;

    const [ value, setValue ] = useValue( defaultValue || '' , valueFromProps , onChangeFromProps ) ;

    const handleChange = newValue =>
    {
        setValue( newValue ) ;
    } ;

    // Tab mode : Write | Preview
    //
    // Both panels stay mounted (DaisyUI hides the inactive one), so switching back to
    // the editor keeps its scroll position and caret — the hand-rolled version this
    // replaced unmounted the TextArea on every switch.
    if ( previewPosition === 'tab' )
    {
        return (
            <Tabs
                style            = "box"
                contentClassName = "border-base-300 p-4"
                items            = {[
                    {
                        id      : 'write' ,
                        label   : labels.write ?? 'Write' ,
                        content : (
                            <TextArea
                                { ...rest }
                                ref      = { ref }
                                value    = { value }
                                onChange = { handleChange }
                            />
                        ) ,
                    } ,
                    {
                        id      : 'preview' ,
                        label   : title ,
                        content : (
                            <div className="min-h-50">
                                <Markdown { ...markdownProps }>
                                    { value || nothing }
                                </Markdown>
                            </div>
                        ) ,
                    } ,
                ]}
            />
        ) ;
    }

    // Split view : Side by side or vertical
    const isHorizontal = previewPosition === 'right' ;

    return (
        <div className={ cn(
            'grid gap-4',
            isHorizontal ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
        )}>
            {/* Editor */}
            <div>
                <TextArea
                    { ...rest }
                    ref      = { ref }
                    value    = { value }
                    onChange = { handleChange }
                />
            </div>

            {/* Preview */}
            { showPreview && (
                <div>
                    { rest.label && (
                        <span className={ FIELD_TITLE_CLASS }>
                            <span>{ title }</span>
                        </span>
                    )}
                    <div className="border border-base-300 rounded-box p-4 min-h-50 overflow-auto">
                        <Markdown { ...markdownProps }>
                            { value || nothing }
                        </Markdown>
                    </div>
                </div>
            )}
        </div>
    ) ;
} ;

TextAreaMarkdown.displayName = 'TextAreaMarkdown' ;

export default TextAreaMarkdown ;