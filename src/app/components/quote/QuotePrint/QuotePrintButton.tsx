'use client';

import { css } from '../../../../../styled-system/css';
import { Button } from '../../Button/Button';

export const QuotePrintButton = () => (
    <div
        data-no-print
        className={ css( { marginTop: 'md' } ) }
    >
        <Button
            type='button'
            variant='outlineDark'
            size='lg'
            rounded='lg'
            fullWidth
            onClick={ () => window.print() }
        >
            Print this quote
        </Button>
    </div>
);
