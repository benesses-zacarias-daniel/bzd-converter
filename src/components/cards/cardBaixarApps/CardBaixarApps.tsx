import style from "./CardBaixarApps.module.css";
//hooks
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import Img from "../../img/Img";
//Ícones
import download from "../../../assets/icones/download.svg";
import smartphone from "../../../assets/icones/smartphone.svg";
import windows from "../../../assets/icones/windows.svg";
import linux from "../../../assets/icones/linux.svg";
import { Fragment } from "react/jsx-runtime";
//Tipos

type arquivos = {
    id: string;
    nomeArquivo: string;
    recomendacoes: string[];
    descricao: string;
    versao: string;
    tamanho: string;
    plataforma: string;
    textoBotao: string;
    linkDownload: string;
    linkApp: string;
}

type CardImgSelecionadaProps = {
    arquivos: arquivos[];
}

const CardBaixarApps = ({ arquivos }: CardImgSelecionadaProps) => {

    const iconesPlataformas = [smartphone, windows, linux]

    return (

        arquivos?.map((arquivo, pos) => {

            return (

                <ContainerDiv key={arquivo?.id} id={"containerCardBaixarApp"} className={style.containerCardBaixarApp} onClick={() => { }}
                    children={
                        <>
                            <ContainerDiv id={"areaIconeNomeRecomendacao"} className={style.areaIconeNomeRecomendacao} onClick={() => { }}
                                children={
                                    <>
                                        <div className={style.areaIcone}>
                                            <Img src={iconesPlataformas[pos]} alt={"Ícone de smartphone"} className={style.iconesPlataformas} />
                                        </div>
                                        <div className={style.nomePlataforma}>
                                            <h5>{arquivo?.nomeArquivo}</h5>
                                        </div>
                                        <div className={style.recomendacoes}>
                                            {arquivo?.recomendacoes?.map((recomendacao, posRecomendacao) => {
                                                return (
                                                    <Fragment key={posRecomendacao}>
                                                        <p>{recomendacao}</p>
                                                        {posRecomendacao === arquivo?.recomendacoes?.length - 1 ? "" : <div className={style.ponto}></div>}
                                                    </Fragment>
                                                )
                                            })}
                                        </div>
                                    </>
                                }
                            />

                            <ContainerDiv id={"areaDescricao"} className={style.areaDescricao} onClick={() => { }}
                                children={
                                    <>
                                        <div className={style.descricao}>
                                            {arquivo?.descricao}
                                        </div>
                                        <div className={style.areaVeraoPlataforma}>
                                            <p>v{arquivo?.versao}</p>
                                            <div className={style.ponto}></div>
                                            <p>{arquivo?.tamanho} MB</p>
                                            <div className={style.ponto}></div>
                                            <p>{arquivo?.plataforma}</p>
                                        </div>
                                    </>
                                }
                            />

                            <ContainerDiv id={"areaBotaoBaixar"} className={style.areaBotaoBaixar} onClick={() => { }}
                                children={
                                    <a href={arquivo?.linkApp} className={style.linkBaixarApp} download={arquivo?.linkDownload} children={

                                        <>
                                            <Img src={download} alt={"Ícone de raio"} />
                                            <p>{arquivo?.textoBotao}</p>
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

export default CardBaixarApps;