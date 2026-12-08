import style from "./CardImgSelecionada.module.css";
//hooks
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import Img from "../../img/Img";
import Button from "../../button/Button";
//Ícones
import fechar from "../../../assets/icones/fechar.svg";
import eficiente from "../../../assets/icones/eficiente.svg";
//Tipos

type imagens = {
    id: string;
    nomeImagem: string;
    srcImagem: string;
    altImagem: string;
    tamanhoImagem: string;
}

type CardImgSelecionadaProps = {
    imagens: imagens[];
    onClickRemoverImagem: (idImagem: string) => void
}

const CardImgSelecionada = ({ imagens, onClickRemoverImagem }: CardImgSelecionadaProps) => {

    return (
        <>
            {imagens.map((imagem) => {
                return (

                    <ContainerDiv key={imagem.id} id={"areaCardImgSelecionada"} className={style.areaCardImgSelecionada} onClick={() => { }}
                        children={
                            <>
                                <ContainerDiv id={"areaImgNome"} className={style.areaImgNome} onClick={() => { }}
                                    children={
                                        <>
                                            <Img src={imagem.srcImagem} alt={imagem.altImagem} className={style.imagem} />
                                            <div className={style.nomeImg}>
                                                <h4>{imagem.nomeImagem}</h4>
                                                <div className={style.areaTamanhoStatus}>
                                                    <div className={style.tamanhoImg}>
                                                        <code>
                                                            {imagem.tamanhoImagem} MB
                                                        </code>
                                                    </div>
                                                    <code>
                                                        <div className={style.ponto}>  </div>
                                                    </code>

                                                    <div className={style.statusImg}>
                                                        <code>
                                                            Pronta
                                                        </code>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    }
                                />
                                <ContainerDiv id={"areaBtnRemover"} className={style.areaBtnRemover} onClick={() => { }}
                                    children={
                                        <Button onClick={() => { onClickRemoverImagem(imagem.id) }} className={style.btnRemoverImagem} children={
                                            <Img src={fechar} alt={"Ícone de x"} />
                                        } />
                                    }
                                />
                            </>
                        }
                    />
                )
            })
            }
            <ContainerDiv id={"areaBtnConverter"} className={style.areaBtnConverter} onClick={() => { }}
                children={
                    <Button onClick={() => { }} className={style.btnConverterImagens} children={
                        <>
                            <Img src={eficiente} alt={"Ícone de raio"} />
                            <p>Converter imagem</p>
                        </>
                    } />
                }
            />
        </>
    )
};


export default CardImgSelecionada;