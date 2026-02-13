import type { MutationObserChangeLog } from "../../../types";

export function mutationObserverHelper( mutationsList: MutationRecord[], _mutationObserver: MutationObserver ) {
  try {
      return function(changeLog: MutationObserChangeLog)  {

        for( const mutation of mutationsList ) {
          if (mutation.type === 'characterData') {

            const newValue = mutation.target.textContent;
            const oldValue = mutation.oldValue;     
            changeLog( mutation.target?.parentNode!, 'characterData', { oldValue, newValue });

          } else if ( mutation.type === 'childList') {
              // Track node added and nodes removed.
              if ( mutation.addedNodes?.length > 0 ) {
                mutation.addedNodes.forEach(node => {
                  const nodeData = node?.textContent!
                  changeLog( node, 'added', { nodeData });
                });
              }

              if ( mutation.removedNodes?.length > 0 ) {
                mutation.removedNodes.forEach(node => {
                  const nodeData = node?.textContent!
                  changeLog( node, 'removed', { nodeData });
                });
              }

          } else if (mutation.type === 'attributes' ) {

              const attributeName = mutation.attributeName;
              const targetElement = mutation.target as Element | null;
              const newValue = attributeName && targetElement ? targetElement.getAttribute(attributeName) : null;
              const oldValue = mutation.oldValue;
              changeLog( mutation.target!, `attribute: ${attributeName}`, { oldValue, newValue });

          }
        }
      }
      
  } catch (error) {
    console.log('handleEditorChangesObserver', error);
    throw error;
  }
}