import style from "./CardImgDownload.module.css";
//hooks
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import Img from "../../img/Img";
//Ícones
import download from "../../../assets/icones/download.svg";
import ckeck from "../../../assets/icones/check.svg";
//Tipos

type imagens = {
    id: string;
    nomeImagem: string;
    srcImagem: string;
    srcDownload: string;
    altImagem: string;
    novoTamanho: string;
}

type CardImgSelecionadaProps = {
    imagens: imagens[];
}

const CardImgDownload = ({ imagens }: CardImgSelecionadaProps) => {

    return (
        imagens.map((imagem) => {
            return (

                <ContainerDiv key={imagem.id} id={"containerImgDownload"} className={style.containerImgDownload} onClick={() => { }}
                    children={
                        <>
                            <ContainerDiv id={"areaImgNome"} className={style.areaImgNome} onClick={() => { }}
                                children={
                                    <>
                                        <Img src={imagem.srcImagem} alt={imagem.altImagem} className={style.imagemDownload} />
                                        <div className={style.nomeImg}>
                                            <h6>{imagem.nomeImagem}</h6>
                                            <div className={style.areaTamanhoStatus}>
                                                <div className={style.tamanhoImg}>
                                                    <code>
                                                        {imagem.novoTamanho} MB
                                                    </code>
                                                </div>
                                                <div className={style.check}>
                                                    <Img src={ckeck} alt={"Ícone de ckeck"} className={style.iconeCkeck} />
                                                    <p>Convertida</p>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                }
                            />
                            <ContainerDiv id={"areaGuardarImagem"} className={style.areaGuardarImagem} onClick={() => { }}
                                children={
                                    <a href={imagem.srcImagem} className={style.linkDownloadImagem} download={imagem.srcDownload} children={
                                        <>
                                            <Img src={download} alt={"Ícone de download"} />
                                            <p>Guardar</p>
                                        </>
                                    } />
                                }
                            />
                        </>
                    }
                />
            )
        })
    )
};


export default CardImgDownload;