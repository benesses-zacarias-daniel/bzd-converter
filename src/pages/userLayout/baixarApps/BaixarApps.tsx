import style from "./BaixarApps.module.css";
//Componentes
import ContainerSection from "../../../components/common/containerSect/ContainerSection";

const BaixarApps = () => {

    return (
        <ContainerSection id={"containerBaixarAppsGeral"} className={style.containerBaixarAppsGeral} onClick={() => { }}

            children={<p>BZD Baixar Apps</p>}
        />
    )
}

export default BaixarApps;