import { memo, type ReactNode } from "react";
import type { IconProps } from "../types";
import Tooltip from '@mui/material/Tooltip';

export const FormatImageRight: React.FC<IconProps> = memo<IconProps>(({...props}: IconProps): ReactNode => {
    return (
      <Tooltip title={props?.toolTip} placement="right-start">
        <svg xmlns="http://www.w3.org/2000/svg"
            className={props?.className}
            height={props?.height} 
            viewBox="0 -960 960 960" 
            width={props?.width} 
            fill={props?.color}
            onClick={props?.onClick}
        >
            <path d="M120-780v-60h720v60H120Zm330 495v-390h390v390H450Zm60-60h270v-270H510v270ZM120-120v-60h720v60H120Zm525-360Z"/>
        </svg>
      </Tooltip>
    );
});