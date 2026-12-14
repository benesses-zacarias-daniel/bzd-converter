import style from "./Historico.module.css";
//Componentes
import ContainerSection from "../../../components/common/containerSect/ContainerSection";

const Historico = () => {

    return (
        <ContainerSection id={"containerHistoricoGeral"} className={style.containerHistoricoGeral} onClick={() => { }}

            children={<p>BZD Históricos</p>}
        />
    )
}

export default Historico;