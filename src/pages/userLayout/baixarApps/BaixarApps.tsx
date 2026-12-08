import style from "./BaixarApps.module.css";
//Componentes
import ContainerSection from "../../../components/common/containerSect/ContainerSection";
import CardTituloSessao from "../../../components/cards/cardTituloSec/CardTituloSessao";
import ContainerDiv from "../../../components/common/containerDiv/ContainerDiv";

const BaixarApps = () => {

    return (
        <ContainerSection id={"containerBaixarAppsGeral"} className={style.containerBaixarAppsGeral} onClick={() => { }}
            children={
                <>
                    <CardTituloSessao tituloSessao={"Baixar BZD Converter"} tituloInfo={"Escolhe a versão correspondente ao teu telemóvel ou computador."} />
                    <ContainerDiv id={"areaBaixarApps"} className={style.areaBaixarApps} onClick={() => { }}
                        children={
                            <></>
                        }
                    />
                </>
            }
        />
    )
}

export default BaixarApps;