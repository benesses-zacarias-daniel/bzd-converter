import style from "./Footer.module.css";

const Footer = () => {
    const ano = new Date().getFullYear();

    return (
        <footer className={style.footer}>
            <div className={style.textoFooter}>
                © {ano} Todos os direitos reservados - Desenvolvido por <strong className={style.nomeAutor}>
                    <abbr title="Benesses Zacarias Daniel">BZD</abbr>
                </strong> -  Nampula, Moçambique
            </div>
        </footer>
    )
}

export default Footer;