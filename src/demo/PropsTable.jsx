import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from './ExampleCard' ;
import RichText    from './RichText' ;

/**
 * The options of a component, in a table.
 *
 * @module demo/PropsTable
 *
 * @param {Object} props
 * @param {string} [props.path='demo.shared.props'] - Dot notation path to the names of the columns.
 * @param {Array<{ name : string , text : string , type : string }>} props.rows
 */
const PropsTable = ( { path = 'demo.shared.props' , rows } ) =>
{
    const t = useI18n( path ) ;

    return (
        <ExampleCard title={ t.title }>
            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    <thead>
                        <tr>
                            <th>{ t.name }</th>
                            <th>{ t.type }</th>
                            <th>{ t.text }</th>
                        </tr>
                    </thead>
                    <tbody>
                        { rows.map( ( { name , text , type } ) => (
                            <tr key={ name }>
                                <td className="font-mono text-xs">{ name }</td>
                                <td className="font-mono text-xs">{ type }</td>
                                <td><RichText>{ text }</RichText></td>
                            </tr>
                        ) ) }
                    </tbody>
                </table>
            </div>
        </ExampleCard>
    ) ;
} ;

PropsTable.displayName = 'PropsTable' ;

export default PropsTable ;
