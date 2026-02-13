export const FIRST_PARAGRAPH = 'first-paragraph';

export const paragraphProps = {
    elementName: 'p', 
        attributes: [
        { key: 'id', value: FIRST_PARAGRAPH },
        { key: 'contentEditable', value: 'true' }
    ]
};

export const textNodeProps = {
    elementName: 'text', 
        attributes: [
        { key: 'content', value: null } 
    ]
};

// export const spanProps = {
//     elementName: 'span', 
//     attributes: [
//         { key: 'classList', value: 'new-cursor' },
//         { key: 'id', value: 'cursor' },
//         { key: 'innerText', value:  `\u200B`}
//     ]
// };

export const spanProps = {
    elementName: 'span', 
    attributes: [
        { key: 'id', value: 'first-paragraph-span' },
        // { key: 'innerText', value:  `\u200B`}
    ]
};

export const attributes = [
  { key: 'textContent', value: undefined },  
  { key: 'contentEditable', value: 'false' },
  { key: 'dataset', value: 'dbField' },
  { key: 'classList', value: 'inserted-field' }
];