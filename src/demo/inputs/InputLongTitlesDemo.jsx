'use client' ;

import Container from '@/display/Container' ;

import Checkbox from '@/components/checkboxes/Checkbox' ;
import Input    from '@/components/inputs/Input' ;
import TextArea from '@/components/inputs/TextArea' ;
import Select   from '@/components/selects/Select' ;

import useI18n from '@/contexts/locale/useI18n' ;

/**
 * Fields as narrow as on a phone, with a title that does not fit on a line.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.inputs.longTitles'] - Dot notation path to the demo locale.
 */
const InputLongTitlesDemo = ( { path = 'demo.inputs.longTitles' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const badge = <span className="badge badge-sm">{ t.badge }</span> ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h3 className="text-2xl font-bold">{ t.title }</h3>

            <p className="text-sm text-base-content/70">
                { t.note }
            </p>

            <div className="flex flex-wrap items-start gap-8 *:w-full *:max-w-72">
                <div className="flex flex-col gap-4">
                    <Input label={ t.long } />
                    <Input label={ t.short } />
                </div>
                <div className="flex flex-col gap-4">
                    <TextArea label={ t.long } rows={ 2 } />
                    <Checkbox label={ t.accept } />
                </div>
                <div className="flex flex-col gap-4">
                    <Select label={ t.long }>
                        <option value={ 1 }>1</option>
                        <option value={ 2 }>2</option>
                    </Select>
                    <Input label={ t.word } />
                    <Input label={ <>{ t.word } <span className="text-error">*</span></> } />
                </div>
                <div className="flex max-w-28! flex-col gap-4">
                    <Input label={ <>{ t.short } { badge }</> } />
                    <Input label={ <>{ t.address } { badge }</> } />
                    <Input label={ <>{ t.word } { badge }</> } />
                </div>
                <div className="flex max-w-28!">
                    <Input className="flex-1" label={ t.word } />
                </div>
            </div>

        </Container>
    ) ;
} ;

export default InputLongTitlesDemo ;
