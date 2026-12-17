import "../Input.css";

type InputRadioProps = {
    id: string;
    value: string;
    checked: boolean;
    name: string;
    className?: string;
    onChange: (evt: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputRadio = ({ id, name, value, className = "", checked, onChange = () => { } }: InputRadioProps) => {

    return (
        <input type={"radio"} className={className} name={name} id={id} checked={checked} required={true} value={value} onChange={(evt) => { onChange(evt) }} />
    );
}

export default InputRadio;