import style from "./CardSelecionadas.module.css";
//hooks
//Componentes
import ContainerDiv from "../../common/containerDiv/ContainerDiv";
import CardImgSelecionada from "../cardImgSelecionada/CardImgSelecionada";

const CardSelecionadas = () => {

    const imagensSelecionadas = [{
        id: "1",
        nomeImagem: "pc01.jpeg",
        srcImagem: "/img/pc01.jpeg",
        altImagem: "pc",
        tamanhoImagem: "3.8"
    }, {
        id: "3",
        nomeImagem: "pc03.jpeg",
        srcImagem: "/img/pc03.jpeg",
        altImagem: "pc",
        tamanhoImagem: "6"
    }];

    const onClickRemoverImagem = (idImagem: string) => {
        const filtrada = imagensSelecionadas.filter((img) => img.id !== idImagem);
        console.log(filtrada);

    }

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
                            <CardImgSelecionada imagens={imagensSelecionadas} onClickRemoverImagem={(idImagem) => { onClickRemoverImagem(idImagem) }} />
                        }
                    />
                </>
            }
        />
    )
};


export default CardSelecionadas;