import { MouseEventTestHelper } from '../../editorParagraphNodeKeyBoardEventListener/tests/editorParagraphNodeEventListenerTestHelper/editorParagraphNodeEventListenerTestHelper';
import { buildParagraphCollection } from '..';
import { it, describe, expect } from '@jest/globals';
import '@testing-library/jest-dom';


describe('Paragraph Node. Build Paragraph Collection', () => {
 
    it('test_001_BuildParagraphCollection: Single Paragraph Node Selection', async () => { 

        const {

            selection, 
            range

        } = new MouseEventTestHelper()
            .arrange_Test_BuildParagraphCollection_Single_Paragraph_Selection();

        const result = buildParagraphCollection(selection!, range);

        if ( result ) {

            expect( result.length ).toStrictEqual(1);
            expect ( result[0] ).toStrictEqual( 'first-paragraph' );
            
        }

    });


    it('test_002_BuildParagraphCollection: Multi Paragraph Node Selection', async () => { 

        const {

            selection, 
            range

        } = new MouseEventTestHelper()
            .arrange_Test_BuildParagraphCollection_Multi_Paragraph_Selection();
        
        const result = buildParagraphCollection(selection!, range);

        if ( result ) {

            expect( result.length ).toStrictEqual(4);
            expect ( result[0] ).toStrictEqual( 'first-paragraph' );
            expect ( result[1] ).toStrictEqual( 'second-paragraph' );
            expect ( result[2] ).toStrictEqual( 'third-paragraph' );
            expect ( result[3] ).toStrictEqual( 'fouth-paragraph' );
            
        }

    });

 });







