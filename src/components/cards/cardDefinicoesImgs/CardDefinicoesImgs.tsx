import style from "./CardDefinicoesImgs.module.css";
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import InputRadio from "../../form/inputRadio/InputRadio";
import { useEffect, useState } from "react";
import InputRange from "../../form/inputRange/InputRange";


const CardDefinicoesImgs = () => {

    const [novasDimensoes, setNovasDimensoes] = useState<boolean>(true);
    const [qualidade, setQualidade] = useState<number>(0);

    const onChangeNovasDimensoes = (mudar: boolean) => {
        setNovasDimensoes(mudar);
    }

    const onChangeQualidade = (evt: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = evt.target;

        setQualidade(Number(value));
    }

    useEffect(() => {
        console.log(novasDimensoes);

    }, [novasDimensoes])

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
                                        <code>
                                            {qualidade}%
                                        </code>
                                    </div>
                                </div>
                                <InputRange id={"inputQualidade"} onChange={(evt) => { onChangeQualidade(evt) }} />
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