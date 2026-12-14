import type { ReactNode } from "react";

interface ContainerDivProps {
    children: ReactNode;
    id?: string
    className?: string;
    onClick?: (evt: React.MouseEvent<HTMLDivElement>) => void;
}

const ContainerDiv = ({ children, className = "", onClick = () => { }, id }: ContainerDivProps) => {

    return (
        <div className={className} id={id} onClick={(evt) => {
            onClick?.(evt);
        }}>
            {children}
        </div>
    )
}

export default ContainerDiv;