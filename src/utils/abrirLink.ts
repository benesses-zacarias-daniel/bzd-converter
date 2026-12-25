import { openUrl } from "@tauri-apps/plugin-opener";

const abrirPortfolio = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    await openUrl('https://benesses-dev.vercel.app/');
};


export default abrirPortfolio;