import style from "./BaixarApps.module.css";
//Componentes
import ContainerSection from "../../../components/common/containerSect/ContainerSection";
import CardTituloSessao from "../../../components/cards/cardTituloSec/CardTituloSessao";

const BaixarApps = () => {

    return (
        <ContainerSection id={"containerBaixarAppsGeral"} className={style.containerBaixarAppsGeral} onClick={() => { }}

            children={
                <>
                    <CardTituloSessao tituloSessao={"Baixar BZD Converter"} tituloInfo={"Escolhe a versão correspondente ao teu telemóvel ou computador."} />
                </>
            }
        />
    )
}

export default BaixarApps;