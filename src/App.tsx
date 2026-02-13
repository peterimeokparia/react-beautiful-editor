import type { IMessageData, ISelectionData } from './types';
import type { ISessionData } from './backend/sessionStore.ts';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams } from 'react-router-dom';

// change
import EditorWebSocketManager from './operations/editorWebSocketManager';
import DataGridEditingComponent from './frontEnd/components/DataGridEditingComponent/index.tsx';
import LinearProgressBarComponent from './frontEnd/components/LinearProgressBarComponent/index.tsx';
import EditorParagraphNodeKeyBoardEventListener from './operations/editorParagraphNodeManager/listeners/editorParagraphNodeKeyBoardEventListener';
import EditorParagraphNodeMouseEventListener from './operations/editorParagraphNodeManager/listeners/editorParagraphNodeMouseEventListener';
import EditorParagraphNodeInputEventListener from './operations/editorParagraphNodeManager/listeners/editorParagraphNodeInputEventListener/index.ts';
import EditorTextEditsManager from './operations/editorTextEditManager/index.ts';
import './App.css';
import './index.css';
import EditorComponent from './frontEnd/components/EditorComponent/index.tsx';
import EditorOperationsManager from './operations/editorOperationsManager/index.ts';


function App() {  
  let [ enableEditor, setEnableEditor ] = useState<boolean>(false);
  let [ editor, setEditor ] = useState<HTMLElement | null>(null);

  const [ nodeWithStyleToUpdate, setNodeWithStyleToUpdate ] = useState<HTMLImageElement | undefined>(); //
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 }); // remove this???
  const [menuVisible, setMenuVisible] = useState(false);
  const [socketMgr, setSocketMgr] = useState<EditorWebSocketManager | undefined>(undefined);
  const [ selectionData, setSelectionData ] = useState<IMessageData>();
  const [ cursorData, setCursorData ] = useState<IMessageData>();

  const divRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const { author } = useParams<{ author: string }>();

  const handleSettingSelectionData = useCallback(( selectionData: IMessageData ) => {   
    setSelectionData( selectionData );
  }, []);

  const handleCursorData = useCallback(( cursorData: IMessageData ) => {   
    setCursorData( cursorData );
  }, []);

  const editorOperations = new EditorOperationsManager( author!, handleSettingSelectionData, handleCursorData );

  useEffect(() => {   
    setTimeout(() => {
      setEnableEditor(true);
    }, 1000);
  }, []);

  useEffect(() => {

    if ( cursorData ) {
      console.log('clickData', cursorData)
    }

    if ( selectionData ) {
      console.log('selectionData', selectionData)
    }

  }, [ selectionData, cursorData ]);


  // // CLEAN
  // useEffect(() => {
  //   const fetchPost = async () => {
  //   try {
  //       // const response = await fetch(`http://localhost:3000/sessions?author=${author}`);
  //       // if ( !response.ok ) throw new Error(`HTTP error! status: ${response.status}`);
        
  //       // const data = await response.json();

  //       // const sessionIdData = data[0] as unknown as Partial<ISessionData>;
  //       // if ( !sessionIdData ) throw Error(`sessionData not set!`);

  //       // const wsManager = EditorWebSocketManager.getInstance( sessionIdData! );
  //       // if ( !wsManager  ) throw Error(`wsManager not set!`);

  //       // console.log('wsManager-sessionData', wsManager, sessionIdData);

  //       // const handleEditorMessages = ( message: IMessageData ) => {
  //       //   editor = editor ?? document?.getElementById('editor')! as HTMLElement;
          
  //       //   wsManager.sanityCheck( message );

  //       //   paragraphNodeManager.handleWsMessage( editor, message );
  //       //   selectionNodeDecoratorManager.handleWsMessage( message );
  //       //   new MultipleChoiceParagraphNode().handleWsMessage( editor, message ); 

  //       // };

  //       // wsManager!.handleReceivedWsMessage( handleEditorMessages );

  //       // editor = editor ?? document?.getElementById('editor')! as HTMLElement;

  //       // const keyBoardEventListener = new EditorParagraphNodeKeyBoardEventListener( author!, editor!, paragraphNodeManager,
  //       //   cursorPositionManager,
  //       //   wsManager!
  //       // );
  //       // const mouseEventListener = new EditorParagraphNodeMouseEventListener( author!, editor!, paragraphNodeManager,
  //       //   cursorPositionManager,
  //       //   wsManager!
  //       // );
  //       // const inputEventListener = new EditorParagraphNodeInputEventListener( author!, editor!, textEditManager, 
  //       //   cursorPositionManager,
  //       //   wsManager!
  //       // );
  //       // const decoratorNodeManager = new EditorSelectionNodeDecoratorEventListener( author!, editor!, selectionNodeDecoratorManager, 
  //       //   paragraphNodeManager, 
  //       //   cursorPositionManager, 
  //       //   wsManager 
  //       // );
  //       // inputEventListener.handleTextInput();
  //       // keyBoardEventListener.addNewParagraphNode();
  //       // keyBoardEventListener.removeParagraphNode();
  //       // mouseEventListener.handleClickEvent();
  //       // decoratorNodeManager.handleSelection();
          
  //   } catch (error) {
  //       // setError(error.message);
  //       console.log('fetchPost', error)
  //   } finally {
  //       // setLoading(false);
  //   }
  // };

  //  fetchPost();

  //   return () => {
  //     // Optional: Cleanup if the App component is unmounted (rare for App.tsx)
  //     // The singleton instance will persist unless the app is closed.
  //   };
  // }, []); 


  // CLEAN
  useEffect(() => {
    const fetchPost = async () => {
    try {
        const response = await fetch(`http://localhost:3000/sessions?author=${author}`);
        if ( !response.ok ) throw new Error(`HTTP error! status: ${response.status}`);
        
        const data = await response.json();

        const sessionIdData = data[0] as unknown as Partial<ISessionData>;
        if ( !sessionIdData ) throw Error(`sessionData not set!`);

        const wsManager = EditorWebSocketManager.getInstance( sessionIdData! );
        if ( !wsManager  ) throw Error(`wsManager not set!`);

        setSocketMgr( wsManager );

        console.log('wsManager-sessionData', wsManager, sessionIdData);

        // const keyBoardEventListener = new EditorParagraphNodeKeyBoardEventListener( author!, editor!, paragraphNodeManager,
        //   cursorPositionManager,
        //   wsManager!
        // );
        // const mouseEventListener = new EditorParagraphNodeMouseEventListener( author!, editor!, paragraphNodeManager,
        //   cursorPositionManager,
        //   wsManager!
        // );
        // const inputEventListener = new EditorParagraphNodeInputEventListener( author!, editor!, textEditManager, 
        //   cursorPositionManager,
        //   wsManager!
        // );
        // const decoratorNodeManager = new EditorSelectionNodeDecoratorEventListener( author!, editor!, selectionNodeDecoratorManager, 
        //   paragraphNodeManager, 
        //   cursorPositionManager, 
        //   wsManager 
        // );
        // inputEventListener.handleTextInput();
        // keyBoardEventListener.addNewParagraphNode();
        // keyBoardEventListener.removeParagraphNode();
        // mouseEventListener.handleClickEvent();
        // decoratorNodeManager.handleSelection();
          
    } catch (error) {
        // setError(error.message);
        console.log('fetchPost', error)
    } finally {
        // setLoading(false);
    }
  };

   fetchPost();

    return () => {
      // Optional: Cleanup if the App component is unmounted (rare for App.tsx)
      // The singleton instance will persist unless the app is closed.
    };
  }, []);

  // function handleUpdatedNode( _result: {node: HTMLImageElement, updateNode: boolean} ) {
  //   // setUpdateNodeStyle(result)
  //   setNodeWithStyleToUpdate(undefined);
  // }

  return (
    <>
    {
      <>  
      { <div style={{ overflow: 'hidden', width: '100vw'}}>
        <> 
          {
            (!enableEditor) && <LinearProgressBarComponent className='editor-load'/>
          } 
          {
            enableEditor && <EditorComponent {...{
              author,
              cursorData,
              selectionData,
              editorOperations
            }}/>
          }
          {/* <div
            id='editor' 
            ref={divRef} // change later
            contentEditable={ enableEditor }
            spellCheck="true" 
            suppressContentEditableWarning={true}
          >
        </div> */}
        </>
        </div>
      }
      </>
    }
    </>

  )













  // return (
  //   <>
  //   {
  //     // webSocket.socket?.OPEN && 
  //     <>  
  //     { <div style={{ overflow: 'hidden', width: '100vw'}}>
  //       {/* <button onClick={() => sendChangeControlRequest() }>{`Request Control`}</button> */}
  //       <code> 
  //         {
  //           (!enableEditor) && <LinearProgressBarComponent className='editor-load'/>
  //         } 
  //         <div
  //           id='editor' 
  //           ref={divRef} // change later
  //           //tabIndex={-1} // change
  //           // ref={webSocket.socket?.OPEN && divRef} // change later
  //           // tabIndex={-1} // change
  //           contentEditable={ enableEditor }
  //           spellCheck="true" 
  //           // onContextMenu={handleContextMenu}
  //           // onMouseUp={handleSelectionChange}
  //           // onKeyUp={handleSelectionChange}
  //           // className='column'
  //           // style={{width: '500px'}}
  //           suppressContentEditableWarning={true}
  //         >
  //           {menuVisible && (
  //             <div
  //              ref={menuRef} // change later
  //               //tabIndex={-1} // change
  //               // ref={webSocket.socket?.OPEN && menuRef} // change later
  //               // tabIndex={-1} // change
  //               // onBlur={() => handleClickOutside()}
  //               style={{
  //                 position: 'absolute',
  //                 top: menuPosition.y,
  //                 left: menuPosition.x,
  //                 backgroundColor: 'white',
  //                 border: '1px solid #ccc',
  //                 padding: '5px',
  //                 zIndex: 1000
  //               }}
  //             >
  //               {/* <button onClick={e => stemNodeManager?.handleChemNode(e, editorRangeSelectionManager)}>ChemNode</button> */}
  //               <button onClick={e => stemNodeManager?.handleChemNode(cursorPositionManager)}>ChemNode</button>
  //               <button>Option 1</button>
  //               <button>Option 2</button>
  //               <button>Option 3</button>
  //             </div>
  //           )}
  //       </div>
  //       </code>
  //       <div className="column">
  //         {/* <ReplyComments editorDataStore = { editorDataStore } /> */}
  //         {/* <button onClick={() => undoRedoStateManger.handleUndo( undoStackState, redoStackState, setUndoStackState, setRedoStackState )}>undo</button> */}
  //         {/* <button onClick={() => undoRedoStateManger.handleRedo( undoStackState, redoStackState, setUndoStackState, setRedoStackState  )}>redo</button> */}
  //         <strong>Fields</strong>
  //         <ul>
  //           <li data-db-field="customField1" className="customField">CustomField1</li>
  //           <li data-db-field="customField2" className="customField">CustomField2</li>
  //           <li data-db-field="customField3" className="customField">CustomField3</li>
  //           <li data-db-field="fname" className="field">First Name</li>
  //           <li data-db-field="lname" className="field">Last Name</li>
  //           <li data-db-field="chem" className="field">Chem</li>
  //         </ul>
  //       </div>
  //       {/* <button onClick={() => undoRedoStateManger.handleUndo( undoStackState, redoStackState, setUndoStackState, setRedoStackState )}>undo</button>
  //         <button onClick={() => undoRedoStateManger.handleRedo( undoStackState, redoStackState, setUndoStackState, setRedoStackState  )}>redo</button> */}
  //       {/* <button onClick={() => handleUndo('editor')}>undo</button>
  //         <button onClick={() => handleRedo('editor')}>redo</button> */}
  //         <label className='upload-image-label'>
  //           + Image
  //         <input type="file" id="image" name="image" accept="image/*"/> 
  //         </label>
  //         { nodeWithStyleToUpdate && 
  //           <DataGridEditingComponent { ...{ nodeWithStyleToUpdate, handleUpdatedNode }} />
  //         }
  //       </div>
  //     }
  //     </>
  //   }
  //   </>

  // )


  // return (
  //   <>
  //     <div>
  //       <a href="https://vite.dev" target="_blank">
  //         <img src={viteLogo} className="logo" alt="Vite logo" />
  //       </a>
  //       <a href="https://react.dev" target="_blank">
  //         <img src={reactLogo} className="logo react" alt="React logo" />
  //       </a>
  //     </div>
  //     <h1>Vite + React</h1>
  //     <div className="card">
  //       <button onClick={() => setCount((count) => count + 1)}>
  //         count is {count}
  //       </button>
  //       <p>
  //         Edit <code>src/App.tsx</code> and save to test HMR
  //       </p>
  //     </div>
  //     <p className="read-the-docs">
  //       Click on the Vite and React logos to learn more
  //     </p>
  //   </>
  // )
}

export default App
