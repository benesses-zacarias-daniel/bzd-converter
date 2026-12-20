import style from "./CardSelecionadas.module.css";
//hooks
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";

const CardSelecionadas = () => {

    return (
        <ContainerDiv id={"areaImgsSelecionadas"} className={style.areaImgsSelecionadas} onClick={() => { }}
            children={
                <>
                    <ContainerDiv id={"areaTituloSelecionadas"} className={style.areaTituloSelecionadas} onClick={() => { }}
                        children={
                            <>
                                <h6>Selecionadas (3)</h6>
                            </>
                        }
                    />
                    <ContainerDiv id={"areaSelecionadas"} className={style.areaSelecionadas} onClick={() => { }}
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


export default CardSelecionadas;