'use client' ;

import { useState } from 'react' ;

import Toggle from '@/components/checkboxes/Toggle' ;

import EntityLink from '@/components/links/EntityLink' ;
import FieldRow   from '@/components/tables/FieldRow' ;
import FieldTable from '@/components/tables/FieldTable' ;
import YesNoBadge from '@/components/tables/YesNoBadge' ;

import { FIELD_LABEL_NARROW } from '@/components/tables/fieldLabelWidths' ;

import useI18n from '@/contexts/locale/useI18n' ;

/**
 * A made-up book, the record of the demo.
 */
const BOOK =
{
    author    : { id : 'ada-lovelace' , name : 'Ada Lovelace' } ,
    available : true ,
    ebook     : false ,
    isbn      : null ,
    link      : 'https://example.com/library/records/notes-on-the-analytical-engine-by-ada-lovelace-1843' ,
    pages     : 66 ,
    weight    : '240 g' ,
    width     : '15 × 23 cm' ,
} ;

/**
 * FieldTable, FieldRow, YesNoBadge and EntityLink : the facts of a record page.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.tables.fieldTable'] - The demo's locale.
 */
const FieldTableDemo = ( { path = 'demo.tables.fieldTable' } = {} ) =>
{
    const t      = useI18n( path ) ?? {} ;
    const fields = t.fields ?? {} ;

    const [ can , setCan ] = useState( true ) ;

    return (
        <div className="card bg-base-200 shadow-xl">
            <div className="card-body gap-6">
                <div className="flex flex-col gap-1">
                    <h2 className="card-title text-2xl">{ t.title }</h2>
                    <p className="text-sm text-base-content/70">{ t.description }</p>
                </div>

                <Toggle
                    inline
                    checked  = { can }
                    label    = { t.can }
                    onChange = { event => setCan( event.target.checked ) }
                    size     = "sm"
                />

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <div className="rounded-box bg-base-100 p-4">
                        <FieldTable
                            rows =
                            { [
                                { key : 'title' , label : fields.title , value : t.book?.title } ,
                                {
                                    key   : 'author' ,
                                    label : fields.author ,
                                    value :
                                    (
                                        <EntityLink
                                            can     = { can }
                                            href    = { `/components/table?author=${ BOOK.author.id }` }
                                            tooltip = { t.tooltip }
                                        >
                                            { BOOK.author.name }
                                        </EntityLink>
                                    ) ,
                                } ,
                                { key : 'published' , label : fields.published , value : t.book?.published } ,
                                BOOK.isbn && { key : 'isbn' , label : fields.isbn , value : BOOK.isbn } ,
                                { key : 'available' , label : fields.available , value : <YesNoBadge value={ BOOK.available } /> } ,
                                { key : 'ebook' , label : fields.ebook , value : <YesNoBadge value={ BOOK.ebook } /> } ,
                                { key : 'link' , label : fields.link , value : BOOK.link } ,
                            ] }
                        />
                    </div>

                    <div className="flex flex-col gap-4">
                        <div className="rounded-box bg-base-100 p-4">
                            <h3 className="mb-2 text-sm font-semibold uppercase opacity-70">{ t.narrow }</h3>
                            <FieldTable labelWidth={ FIELD_LABEL_NARROW }>
                                <FieldRow label={ fields.pages } value={ BOOK.pages } valueClassName="tabular-nums" />
                                <FieldRow label={ fields.width } value={ BOOK.width } />
                                <FieldRow label={ fields.weight } value={ BOOK.weight } />
                            </FieldTable>
                        </div>

                        <p className="text-sm text-base-content/70">{ t.empty }</p>
                    </div>
                </div>
            </div>
        </div>
    ) ;
} ;

FieldTableDemo.displayName = 'FieldTableDemo' ;

export default FieldTableDemo ;
