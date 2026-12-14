import type { ReactNode } from "react";

interface ContainerSectionProps {
    children: ReactNode;
    id?: string
    className?: string;
    onClick?: (evt: React.MouseEvent<HTMLElement>) => void;
}

const ContainerSection = ({ children, className = "", onClick = () => { }, id }: ContainerSectionProps) => {

    return (
        <section className={className} id={id} onClick={(evt) => {
            onClick?.(evt);
        }}>
            {children}
        </section>
    )
}

export default ContainerSection;