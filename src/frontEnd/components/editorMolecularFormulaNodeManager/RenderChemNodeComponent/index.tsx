import React from 'react';
import './style.css';

const RenderChemNodeComponent = ({ 
    paragraphNode,
}: {
    paragraphNode: React.ReactNode,
}) => {


return ( 
    <>
        <div>
           { paragraphNode }
        </div>
       
 </>
)};

export default RenderChemNodeComponent;