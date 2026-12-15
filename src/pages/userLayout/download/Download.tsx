import style from "./Download.module.css";
//Componentes
import ContainerSection from "../../../components/common/containerSect/ContainerSection";
import CardTituloSessao from "../../../components/cards/cardTituloSec/CardTituloSessao";

const Download = () => {

    return (
        <ContainerSection id={"containerDownloadGeral"} className={style.containerDownloadGeral} onClick={() => { }}

            children={
                <>
                    <CardTituloSessao tituloSessao={"Downloads"} tituloInfo={"Gere e guarda as tuas imagens já convertidas para WebP."} />
                </>
            }
        />
    )
}

export default Download;