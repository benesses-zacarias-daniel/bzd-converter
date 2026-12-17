import "../Input.css";

type InputRangeProps = {
    id: string;
    className?: string;
    onChange: (evt: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputRange = ({ id, className = "", onChange = () => { } }: InputRangeProps) => {

    return (
        <input type={"range"} className={className} min={0} max={100} step={1} id={id} required={true} onChange={(evt) => { onChange(evt) }} />
    );
}

export default InputRange;