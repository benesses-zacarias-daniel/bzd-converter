import style from "./CardDefinicoesImgs.module.css";
//Componentes
import Img from "../../img/Img";
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import InputFile from "../../form/inputFile/InputFile";
//Ícones
import Upload from "../../../assets/icones/upload.svg";
import addImagem from "../../../assets/icones/addImagem.svg";

const CardDefinicoesImgs = () => {

    const imagensAceites = ["PNG", "JPG", "JPEG", "GIF", "BMP", "TIFF"];

    return (
        <ContainerDiv id={"areaSelectImg"} className={style.areaSelectImg} onClick={() => { }}
            children={
                <>
                    <label className={style.labelImg} htmlFor={"inputImagem"}>
                        <div className={style.fundoImgLabel}>
                            <Img src={Upload} alt={"Ícone de upload (Núvem)"} className={style.iconeInput} />
                        </div>
                        <h4>Arraste as taus imagens para aqui</h4>
                        <p>ou seleciona os ficheiros no seu dispositivo</p>
                        <label className={style.labelBtn} htmlFor={"inputImagem"}>
                            <Img src={addImagem} alt={"Ícone de Adcioner Imagem"} className={style.labelBtnIcone} />
                            <p>
                                Selecionar imagens
                            </p>
                        </label>
                        <ContainerDiv id={"imgsAceites"} className={style.imgsAceites} onClick={() => { }}
                            children={
                                imagensAceites?.map((imgAceite, pos) => {
                                    return (
                                        <div key={pos} className={style.imagens}>
                                            <div className={style.imgAceite}>
                                                <code>
                                                    {imgAceite}
                                                </code>
                                            </div>
                                            {pos === imagensAceites?.length - 1 ? "" : <div className={style.ponto}></div>}
                                        </div>
                                    )
                                })
                            } />
                    </label>
                    <div className={style.areaOcultarInput}>
                        <InputFile id={"inputImagem"} value={""} onChange={() => { }} />
                    </div>
                </>
            }
        />
    )
};


export default CardDefinicoesImgs;