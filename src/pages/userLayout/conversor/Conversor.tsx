import style from "./Conversor.module.css";
//Componentes
import ContainerSection from "../../../components/common/containerSect/ContainerSection";
import CardTituloSessao from "../../../components/cards/cardTituloSec/CardTituloSessao";
import ContainerDiv from "../../../components/common/containerDiv/ContainerDiv";
import InputFile from "../../../components/form/inputFile/InputFile";
//Ícones
import Upload from "../../../assets/icones/upload.svg"
import Img from "../../../components/img/Img";


const Conversor = () => {


    return (
        <ContainerSection id={"containerConversorGeral"} className={style.containerConversorGeral} onClick={() => { }}
            children={
                <>
                    <CardTituloSessao tituloSessao={"Conversor de Imagens"} tituloInfo={"Converte e otimiza as tuas imagens facilmente, sem depender de internet."} />
                    <ContainerDiv id={"containerConteudoConversor"} className={style.containerConteudoConversor} onClick={() => { }}
                        children={
                            <>
                                <ContainerDiv id={"areaInputImagem"} className={style.areaInputImagem} onClick={() => { }}
                                    children={
                                        <>
                                            <label className={style.lableImg} htmlFor="img_prods">
                                                <div className={style.fundoImgLabel}>
                                                    <Img src={Upload} alt={"Ícone de upload (Núvem)"} className={style.iconeInput} />
                                                </div>
                                                <p>Arraste as taus imagens para aqui</p>
                                                <p>ou seleciona os ficheiros no seu dispositivo</p>
                                                <p>JPG,PNG (Máx 5 MB por foto)</p>
                                            </label>
                                            <div className={style.areaOcultarInput}>
                                                <InputFile id={"img_prods"} className={style.input_imagem} value={""} onChange={() => { }} />
                                            </div>
                                        </>
                                    }
                                />
                            </>
                        } />

                </>
            }
        />
    )
}

export default Conversor;