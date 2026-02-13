// import React, { useRef, memo, useReducer } from 'react';
// import type { MultipleChoiceParagraphBlock } from '../../../../frontEnd/store/features/editorReducerSlice';
// import Stack from '@mui/material/Stack';
// import ParagraphBlockComponent from '../../../ParagraphBlockComponent';


// export type MultipleChoiceOptionFormProp = {
//     block: MultipleChoiceParagraphBlock
// };


// export type MultipleChoiceOption = {
//     id: string;
//     questionId: string;
//     content: string;
//     isCorrect: boolean;
//     answer: string;
// };


// const MultipleChoiceOptionFormComponent: React.FC<MultipleChoiceOptionFormProp> = memo<MultipleChoiceOptionFormProp>(({ ...props }) => {
   
//     const { block } = props;

//     const handleChange = (evt: any) => {  
//         // onChange( block.id, (evt.target as unknown as HTMLParagraphElement)?.textContent);
//         // editorRef.current!.textContent = block!.content!
//       }
    
//       const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//           setNewBlockType(e.target.value as BlockType);
//         };
      
//            <div style={{ marginBottom: '20px' }}>
//               <select value={newBlockType} onChange={handleTypeChange}>
//                 <option value='p'>Paragraph</option>
//                 <option value='mc-p'>Multiple Choice</option>
//               </select>
//               <button onClick={() => addBlock( newBlockType )}>Add Block</button>
//             </div>
     
  
//    return (
//       <>
//         <Stack
//         component="form"
//         sx={{ width: '25ch' }}
//         spacing={2}
//         noValidate
//         autoComplete="off"
//         >
//             <div>
//                 <p id={block.id} className={`editor-block-wrapper ${block.tag}`} 
//                     contentEditable={true}
//                     onInput={handleChange}
//                     //onKeyDown={handleKeyDown}
//                     suppressContentEditableWarning={true}
//                     onBlur={(e) => handleChange(e.currentTarget.textContent || '')} // check
//                     style={{ border: '1px solid #ccc', padding: '8px', minHeight: '1em' }}
//                 /> 
//             </div>
        
//             <div style={{ marginBottom: '20px' }}>
//                 <select value={newBlockType} onChange={handleTypeChange}>
//                 <option value='p'>Paragraph</option>
//                 <option value='mc-p'>Multiple Choice</option>
//                 </select>
//                 <button onClick={() => addBlock( newBlockType )}>Add Block</button>
//             </div>
//         </Stack>
//     </>
//   );

// });



// export default MultipleChoiceOptionFormComponent;