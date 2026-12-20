import style from "./CardImgSelecionada.module.css";
//hooks
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import Img from "../../img/Img";


const CardImgSelecionada = () => {

    return (
        <ContainerDiv id={"areaCardImgSelecionada"} className={style.areaCardImgSelecionada} onClick={() => { }}
            children={
                <>
                    <ContainerDiv id={"areaImgNome"} className={style.areaImgNome} onClick={() => { }}
                        children={
                            <>
                                <Img src={""} alt={""} className={""} />
                                <div className={style.nomeImg}>
                                    <h4>blabla.jpg</h4>
                                    <div className={style.areaTamanhoStatus}>
                                        <div className={style.tamanhoImg}>

                                        </div>
                                        <div className={style.ponto}>

                                        </div>
                                        <div className={style.statusImg}>

                                        </div>
                                    </div>
                                </div>
                            </>
                        }
                    />
                    <ContainerDiv id={"areaBtnRemover"} className={style.areaBtnRemover} onClick={() => { }}
                        children={
                            <>

                            </>

                        }
                    />
                </>
            }
        />
    )
};


export default CardImgSelecionada;