import type React from "react";
import "../Input.css";

type InputFileProps = {
    id: string;
    className?: string;
    onChange: (evt: React.ChangeEvent<HTMLInputElement>) => void;
    value: string;
}

const InputFile = ({ id, className = "", onChange, value }: InputFileProps) => {

    return (
        <input type={"file"} id={id} className={className} value={value} onChange={(evt) => { onChange(evt) }} hidden={true} accept="image/*" />
    );
}

export default InputFile;