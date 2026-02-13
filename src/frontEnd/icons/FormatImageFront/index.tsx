import { memo, type ReactNode } from "react";
import type { IconProps } from "../types";
import Tooltip from '@mui/material/Tooltip';

export const FormatImageFront: React.FC<IconProps> = memo<IconProps>(({...props}: IconProps): ReactNode => {
    return (
        <Tooltip title={props?.toolTip} placement="top">
            <svg xmlns="http://www.w3.org/2000/svg" 
                className={props?.className}
                height={props?.height} 
                viewBox="0 -960 960 960" 
                width={props?.width} 
                fill={props?.color}
                onClick={props?.onClick}
            >
                <path d="M120-120v-60h720v60H120Zm0-165v-60h85v60h-85Zm165 0v-390h390v390H285Zm470 0v-60h85v60h-85Zm-410-60h270v-270H345v270ZM120-450v-60h85v60h-85Zm635 0v-60h85v60h-85ZM120-615v-60h85v60h-85Zm635 0v-60h85v60h-85ZM120-780v-60h720v60H120Zm360 300Z"/>
            </svg>
        </Tooltip>
    );
});