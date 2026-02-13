import { multipleChoiceBlockProps, onChange } from './helpers';
import { render, screen, fireEvent } from '@testing-library/react';
import user from '@testing-library/user-event';
import MultipleChoiceParagraphBlockComponent from '..';
import '@testing-library/jest-dom';


describe('MultipleChoiceParagraphBlockComponent', () => {
  it('renders initial content correctly', () => {

    render( <MultipleChoiceParagraphBlockComponent { ...multipleChoiceBlockProps } /> );

    const paragraphBlock = screen.getByTestId('paragraph-block');
    expect(paragraphBlock).toBeInTheDocument();
    expect(paragraphBlock).toHaveTextContent('Say something...');
  });


  it('calls onChange handler and updates content on user input', () => {

    render( <MultipleChoiceParagraphBlockComponent { ...multipleChoiceBlockProps } /> );
    const paragraphBlock = screen.getByTestId('paragraph-block');
    const newContent = 'Updated content';    
    // Workaround for JSDOM limitation: set innerHTML directly and fire input event
    fireEvent.input(paragraphBlock, { target: { innerHTML: newContent } });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("001", "Updated content");
    expect(paragraphBlock).toHaveTextContent(newContent);
  });


  it('clicks on the add new multiple choice option to add a new option', async () => {

    const clickUser = user.setup();

    const updatedMultipleChoiceBlockProps = { 
      ...multipleChoiceBlockProps,
      block: { ...multipleChoiceBlockProps.block, choices: []}
    };
    
    render( <MultipleChoiceParagraphBlockComponent { ...updatedMultipleChoiceBlockProps} /> );
    const addNewInputOptionButton = screen.getByTestId('add-new-input-option-radio-btn');
    // Workaround for JSDOM limitation: set innerHTML directly and fire input event
    await clickUser.click(addNewInputOptionButton);

    const mainDiv = screen.getByTestId('main-div');
    const radioButtonOptionExists = mainDiv.querySelector('input[name="choice-001"]');
    expect(radioButtonOptionExists !== undefined).toBe(true);
    expect((radioButtonOptionExists as HTMLInputElement)?.name).toStrictEqual('choice-001');
    expect(addNewInputOptionButton !== undefined).toBe(true);
    expect(mainDiv).toHaveClass('editor-block multiple-choice-block multipleChoiceParagraph');
  });

});
