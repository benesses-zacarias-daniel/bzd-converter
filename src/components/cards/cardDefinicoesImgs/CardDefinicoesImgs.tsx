import style from "./CardDefinicoesImgs.module.css";
//hooks
import { useState } from "react";
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import InputRadio from "../../form/inputRadio/InputRadio";
import InputRange from "../../form/inputRange/InputRange";
import InputNormal from "../../form/inputNomal/InputNormal";


const CardDefinicoesImgs = () => {

    const [novasDimensoes, setNovasDimensoes] = useState<boolean>(true);
    const [qualidade, setQualidade] = useState<number>(0);
    const [dimensao, setDimensao] = useState({ "largura": "0", "altura": "0" });

    const onChangeNovasDimensoes = (mudar: boolean) => {
        setNovasDimensoes(mudar);
    }

    const onChangeQualidade = (evt: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = evt.target;

        setQualidade(Number(value));
    }

    const onChangeDimensao = (evt: React.ChangeEvent<HTMLInputElement>, alturaOuLargura: boolean) => {
        const { value } = evt.target;
        if (alturaOuLargura) {
            setDimensao((prev) => {
                return { ...prev, altura: value }
            })

            return;
        }

        setDimensao((prev) => {
            return { ...prev, largura: value }
        })

        console.log(dimensao);
    }

    return (
        <ContainerDiv id={"areaDefinicoes"} className={style.areaDefinicoes} onClick={() => { }}
            children={
                <>
                    <ContainerDiv id={"areaTituloDefinicoes"} className={style.areaTituloDefinicoes} onClick={() => { }}
                        children={
                            <>
                                <h6>Definições</h6>
                                <div className={style.formatoImg}>
                                    WebP
                                </div>
                            </>
                        }
                    />
                    <ContainerDiv id={"areaInputQualidade"} className={style.areaInputQualidade} onClick={() => { }}
                        children={
                            <>
                                <div className={style.tituloQualidade}>
                                    <h6>Qualidade</h6>
                                    <div className={style.qualidade}>
                                        {qualidade}%
                                    </div>
                                </div>
                                <InputRange id={"inputQualidade"} style={{ background: `linear-gradient( to right, #E6F2Fe ${qualidade}%, #f8f9fdb6 ${qualidade}%)` }} onChange={(evt) => { onChangeQualidade(evt) }} value={qualidade} />
                            </>

                        }
                    />
                    <ContainerDiv id={"areaDimensoes"} className={style.areaDimensoes} onClick={() => { }}
                        children={
                            <>
                                <p>Preservar dimensões originais</p>
                                <ContainerDiv id={"areaEscolhaDimensoes"} className={style.areaEscolhaDimensoes} onClick={() => { }}
                                    children={
                                        <>
                                            <div className={style.areaRadio}>
                                                <InputRadio name={"destaque"} id={"sim"} value={""} checked={novasDimensoes === true ? true : false} onChange={() => { onChangeNovasDimensoes(true) }} />
                                                <div className={style.areaLabelRad}>
                                                    <label htmlFor="sim">Sim</label>
                                                </div>
                                            </div>
                                            <div className={style.areaRadio}>
                                                <InputRadio name={"destaque"} id={"nao"} value={""} checked={novasDimensoes === false ? true : false} onChange={() => { onChangeNovasDimensoes(false) }} />
                                                <div className={style.areaLabelRad}>
                                                    <label htmlFor="nao">Não</label>
                                                </div>
                                            </div>
                                        </>
                                    }
                                />
                                {
                                    !novasDimensoes && (
                                        <ContainerDiv id={"containerLarguraAltura"} className={style.containerLarguraAltura} onClick={() => { }}
                                            children={
                                                <>
                                                    <div className={style.areaLarguraAltura}>
                                                        <div className={style.areaLabelRad}>
                                                            <label htmlFor="largura">Largura (px):</label>
                                                        </div>
                                                        <InputNormal id={"largura"} placeholder={"250"} type={"number"} value={dimensao.largura} onChange={(evt) => {
                                                            onChangeDimensao(evt, false)
                                                        }} />
                                                    </div>
                                                    <div className={style.areaLarguraAltura}>
                                                        <div className={style.areaLabelRad}>
                                                            <label htmlFor="altura">Altura (px)   :</label>
                                                        </div>
                                                        <InputNormal id={"altura"} placeholder={"250"} type={"number"} value={dimensao.altura} onChange={(evt) => {
                                                            onChangeDimensao(evt, true)
                                                        }} />
                                                    </div>
                                                </>
                                            }
                                        />
                                    )
                                }
                            </>

                        }
                    />
                    <ContainerDiv id={"areaLocal"} className={style.areaLocal} onClick={() => { }}
                        children={
                            <>
                                <p>Pasta de destino</p>
                                <p>
                                    <em>
                                        /downloads
                                    </em>
                                </p>
                            </>

                        }
                    />
                </>
            }
        />
    )
};


export default CardDefinicoesImgs;