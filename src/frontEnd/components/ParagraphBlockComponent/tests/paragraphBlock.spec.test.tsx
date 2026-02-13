
import { onChange, paragraphBlockProps } from './helpers';
import { render, screen, fireEvent } from '@testing-library/react';
import ParagraphBlockComponent from '..';
import '@testing-library/jest-dom';


describe('ParagraphBlock', () => {
  it('renders initial content correctly', () => {

    render( <ParagraphBlockComponent {...paragraphBlockProps} /> );

    const paragraphBlock = screen.getByTestId('paragraph-block');
    expect(paragraphBlock).toBeInTheDocument();
    expect(paragraphBlock).toHaveClass('editor-block-wrapper p');
    expect(paragraphBlock).toHaveTextContent('Say something...');
  });


  it('calls onChange handler and updates content on user input', () => {

    render( <ParagraphBlockComponent {...paragraphBlockProps} /> );

    const paragraphBlock = screen.getByTestId('paragraph-block');

    const newContent = 'Updated content';
    
    // Workaround for JSDOM limitation: set innerHTML directly and fire input event
    fireEvent.input(paragraphBlock, { target: { innerHTML: newContent } });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("001", "Updated content");
    expect(paragraphBlock).toHaveTextContent(newContent);
  });
});
