import type { IReplyComments } from '../../types';
import { getCommentIdCollection, getSortedRecordsByDate, type CommentEntry } from './helpers';
import moment from "moment";
import EditorStorage from '../editorStorage';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary/AccordionSummary';
import AddCommentIcon from '@mui/icons-material/AddComment';
import DeleteIcon from '@mui/icons-material/Delete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import useReplyComments from "./hooks/useReplyComments";

type ReplyCommentsProp = {
  editorDataStore: EditorStorage<IReplyComments>
};

const ReplyComments = ({ editorDataStore }: ReplyCommentsProp) => {

const {
    addNewComment,
    deleteComment,
    onlineComments,
} = useReplyComments( editorDataStore );

const getParent = ( comment: IReplyComments ) => {
return <div> {
  <div className={"commentCards"}>  
    <div> 
    <div className={""}>
    { 
         <div>
          {<div>{`id ${ comment?.id }`}</div> }
          {<div>{`paragraphId ${ comment?.paragraphId }`}</div>}
          {<div>{`commentParentId ${ comment?.commentParentId }`}</div> }
          {<div>{`CommentId ${ comment?.commentId }`}</div>}
          {<div>{`CommentBy ${ comment?.commentBy }`}</div> }
          {<div>{`CommentDateTime ${ comment?.commentDateTime }`}</div>}
          {<div>{`ParentId ${ comment?.commentParentId }`}</div> }
          {<div>{`CommentId ${ comment?.id }`}</div>}
          { 
            <div> 
              { <span>{`Comment by testuser001`}</span> }
              { <span>{` on ${  moment( comment?.commentDateTime ).local() }`} </span>}
            </div>
          }
          <span> 
              <span>
                <AddCommentIcon
                  className="comment-round-button-1"
                  onClick={() => addNewComment(comment)}
                />
              </span>
              <span>
                 <DeleteIcon
                  className="comment-round-button-3"
                  onClick={() => deleteComment(comment)}
                 />
              </span>
          </span>
          </div>     
    }
      </div>
    </div>
  </div>  
  } 
</div>;
};

const getParentWithChildren = ( commentEntry: CommentEntry ) => {
return <div> {
  <div className={"commentCards"}>  
    <div> 
      <div className={""}>
        { 
          getParent( commentEntry?.parent! )
        }
      </div>
      <div className={""}>
        {
          <Accordion square>  
            <AccordionSummary 
              expandIcon={ ( commentEntry?.children! )?.length > 0 && <ExpandMoreIcon fontSize={'large'}/>}
            >
            </AccordionSummary>
            <div className={"parentCommentHighLight"}>
              {  
                getChildComments( commentEntry?.children! )
              }
            </div>
          </Accordion>
        }
      </div>
    </div>
  </div>  
  } 
</div>;
};

const getChildComments = ( collection: IReplyComments[] ) => {
  return <>  
      { collection?.map(( element )  => {      
      return  [ element ].map( (comment ) => {
      return <div id={comment?.id}>
        <> 
            <div key = {comment?.id} className={"commentCards"}> 
            <div> 
            <div className={""}>
              {/* <EditorComponent
                  className={""}
                  id={ comment?._id }
                  name={ comment?.name } 
                  handleChange={(editor) => handleChange({ ...element, markDownContent: editor }, SET_ONLINECOMMENTS_MARKDOWN, `/onlinecomments/`, saveEditorMarkDownObjectToMw )}
                  content={ element?.markDownContent }
                  upload_url={ editor_upload_url }
              />  */}
              </div>
              <div>
                  { <div>{`Id ${ comment?.id }`}</div> }
                  { <div>{`ParentId ${ comment?.commentParentId }`}</div> }
                  { <div>{`CommentId ${ comment?.id }`}</div>  }
                  { <span>{`Comment by: test001 `}</span> }
                  { <span>{` on ${  moment( comment?.commentDateTime ).local() }`} </span>  }
              </div>
              <span> 
                  <span>
                    <AddCommentIcon
                        className="comment-round-button-1"
                        onClick={() => addNewComment(comment)}
                      />
                  </span>
                  <span>
                      <button 
                        className="comment-round-button-3"
                        onClick={() => deleteComment(comment)}
                       >{`Delete Comment`} </button>
                  </span>
              </span> 
            </div>
            </div>
        </> 
        <div className={ "parentCommentHighLight"}> 
          { ( onlineComments?.filter( _comment => _comment?.commentParentId ===  comment?.id)?.length > 0) &&       
              <Accordion square>  
              <AccordionSummary  
                id="panel1d-header"
                className="panel1d-header"
                expandIcon={ ( onlineComments?.filter( _comment => _comment?.commentParentId ===  comment?.id)?.length > 0) && <ExpandMoreIcon fontSize={'large'}/>}
                aria-controls="panel1a-content"
              > 
              </AccordionSummary>
              {
                <div>
                {
                  `
                  getting nested child comments
                  `
                }
                {
                  
                 getChildComments( getSortedRecordsByDate(onlineComments?.filter( _comment => _comment?.commentParentId ===  comment?.id), 'commentDateTime') )
                }
                </div>
              }
            </Accordion>       
          }     
          </div> 
      </div>;
      });
  })
  }
  </>;
};


const callOnLineComments = ( onlineComments: IReplyComments[]  ) => { 
  return Object.values( getCommentIdCollection( onlineComments ) )?.filter(test => test?.parentKey !== null )?.map( (answerComments: CommentEntry) => {  
    if ( answerComments?.commentKey === 'parent' && !answerComments?.isChild ) {

      if ( answerComments?.hasChildren ) {

        return getParentWithChildren( answerComments );

      } else {

        return getParent( answerComments?.parent! );

      }
        
    } 
  });   
}

return (
  <>
    { 
      <span>
        <AddCommentIcon
            className="comment-round-button-1"
            onClick={() => addNewComment({
            id: undefined,
            paragraphId: 'first-paragraph',
            commentParentId: undefined,
            commentId: '',
            commentBy: '',
            commentDateTime: Date.now(), 
            date: Date.now().toString()
          })}
        />
      </span>
    }            
    { 
      callOnLineComments( onlineComments ) 
    }                         
  </>
); };

export default ReplyComments;