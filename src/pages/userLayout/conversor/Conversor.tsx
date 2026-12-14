import style from "./Conversor.module.css";
//Componentes
import ContainerSection from "../../../components/common/containerSect/ContainerSection";

const Conversor = () => {


    return (
        <ContainerSection id={"containerConversorGeral"} className={style.containerConversorGeral} onClick={() => { }}
            children={<p>BZD Conversor</p>}
        />
    )
}

export default Conversor;