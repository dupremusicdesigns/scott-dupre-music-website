import { css } from '../../../../../styled-system/css';
import type { QuoteView } from '../../../types';
import { formatQuoteDate } from '../../../utils/quoteUtils';

type QuotePrintHeaderProps = {
    quote: QuoteView;
}

export const QuotePrintHeader = ( { quote }: QuotePrintHeaderProps ) => (
    <div
        className={
            css( {
                display: 'none'
                , _print: {
                    display: 'block'
                    , paddingBottom: '16px'
                    , marginBottom: '24px'
                    , borderBottom: '3px solid black'
                }
            } )
        }
    >
        <p
            className={
                css( {
                    fontSize: 'sm'
                    , fontWeight: 'extrabold'
                    , textTransform: 'uppercase'
                } )
            }
        >
            Dupre Music Designs
        </p>
        <h1
            className={
                css( {
                    fontSize: '2xl'
                    , fontWeight: 'black'
                    , textTransform: 'uppercase'
                } )
            }
        >
            { quote.school }
            { ' ' }
            { quote.show.season }
            { ' quote' }
        </h1>
        {
            quote.accepted && (
                <p
                    className={
                        css( {
                            marginTop: 'xs'
                            , fontSize: 'base'
                        } )
                    }
                >
                    { quote.status === 'Approved' ? 'Confirmed' : 'Accepted' }
                    { ' by ' }
                    { quote.accepted.by }
                    { ' on ' }
                    { formatQuoteDate( quote.accepted.date ) }
                </p>
            )
        }
    </div>
);
