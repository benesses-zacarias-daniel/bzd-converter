import style from "./Download.module.css";
//Componentes
import ContainerSection from "../../../components/common/containerSect/ContainerSection";
import CardTituloSessao from "../../../components/cards/cardTituloSec/CardTituloSessao";
import CardImgDownload from "../../../components/cards/cardImgDownload/CardImgDownload";
import ContainerDiv from "../../../components/common/containerDiv/ContainerDiv";

const Download = () => {
    const imagensSelecionadas = [{
        id: "1",
        nomeImagem: "pc01.jpeg",
        srcImagem: "/img/pc01.jpeg",
        srcDownload: "pc01.jpeg",
        altImagem: "pc",
        novoTamanho: "3.8"
    }, {
        id: "3",
        nomeImagem: "pc03.jpeg",
        srcImagem: "/img/pc03.jpeg",
        srcDownload: "pc03.jpeg",
        altImagem: "pc",
        novoTamanho: "6"
    }];

    return (
        <ContainerSection id={"containerDownloadGeral"} className={style.containerDownloadGeral} onClick={() => { }}

            children={
                <>
                    <CardTituloSessao tituloSessao={"Downloads"} tituloInfo={"Gere e guarda as tuas imagens já convertidas para WebP."} />
                    <ContainerDiv id={"areaImagensDownload"} className={style.areaImagensDownload} onClick={() => { }}
                        children={
                            <CardImgDownload imagens={imagensSelecionadas} />}
                    />
                </>
            }
        />
    )
}

export default Download;