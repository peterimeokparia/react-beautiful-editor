import { memo, type ReactNode } from "react";
import type { IconProps } from "../types";
import Tooltip from '@mui/material/Tooltip';

export const FormatImageLeft: React.FC<IconProps> = memo<IconProps>(({...props}: IconProps): ReactNode => {
    return (
        <Tooltip title={props?.toolTip} placement="left-start">
           <svg xmlns="http://www.w3.org/2000/svg" 
            className={props?.className}
            height={props?.height} 
            viewBox="0 -960 960 960" 
            width={props?.width} 
            fill={props?.color}
            onClick={props?.onClick}
            >
                <path d="M120-120v-60h720v60H120Zm0-165v-390h390v390H120Zm60-60h270v-270H180v270Zm-60-435v-60h720v60H120Zm195 300Z"/>
            </svg>
        </Tooltip>
    );
});