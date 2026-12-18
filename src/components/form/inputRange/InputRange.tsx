import "../Input.css";

type InputRangeProps = {
    id: string;
    className?: string;
    value: number;
    style?: React.CSSProperties;
    onChange: (evt: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputRange = ({ id, className = "", style, onChange = () => { }, value }: InputRangeProps) => {

    return (
        <input type={"range"} className={className} style={style} min={0} max={100} step={1} value={value} id={id} required={true} onChange={(evt) => { onChange(evt) }} />
    );
}

export default InputRange;