import "../Input.css";

interface InputNormalProps {
    type: string;
    id: string;
    placeholder: string;
    value: string | number;
    className?: string;
    onChange: (evt: React.ChangeEvent<HTMLInputElement>) => void;
    onInvalid?: (evt: React.FormEvent<HTMLInputElement>) => void;
    onInput?: (evt: React.FormEvent<HTMLInputElement>) => void;
}

const InputNormal = ({ type, id, placeholder, value, className = "", onChange = () => { }, onInvalid = () => { }, onInput = () => { } }: InputNormalProps) => {

    return (
        <input type={type} className={className} id={id} placeholder={placeholder} value={value} onInvalid={(evt) => { onInvalid(evt) }} onInput={(evt) => { onInput(evt) }} required={true} onChange={(evt) => { onChange(evt) }} />
    );
}

export default InputNormal;