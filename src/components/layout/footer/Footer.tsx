import style from "./Footer.module.css";
//Componentes
import Sidebar from "../sidebar/Sidebar";
//jsons
import dadosAutor from "../../../data/dadosAutor.json"

const Footer = () => {
    const ano = new Date().getFullYear();

    return (
        <footer className={style.footer}>
            <Sidebar mostrarMenu={true} footer={true} onClickOcultar={() => { }} />
            <div className={style.textoFooter}>
                © {ano} Todos os direitos reservados - Desenvolvido por <strong className={style.nomeAutor}>
                    <abbr title="Benesses Zacarias Daniel">
                        <a href={dadosAutor.linkSobre} target="_blank">
                            {dadosAutor.nomeAutor}
                        </a>
                    </abbr>
                </strong> -  Nampula, Moçambique
            </div>
        </footer>
    )
}

export default Footer;