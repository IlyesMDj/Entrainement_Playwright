import { type Locator, type Page } from "@playwright/test";

export class LoginPage {

    readonly page: Page;
    readonly champUtilisateur: Locator;
    readonly champsMotDePasse: Locator;
    readonly boutonConnexion: Locator;

    constructor(page: Page){
        this.page = page;
        this.champUtilisateur = page.locator('[data-test="username"]');
        this.champsMotDePasse = page.locator('[data-test="password"]');
        this.boutonConnexion = page.locator('[data-test="login-button"]');
    }

    async seConnecter(utilisateur: string, motDePasse: string){
        await this.champUtilisateur.fill(utilisateur);
        await this.champsMotDePasse.fill(motDePasse);
        await this.boutonConnexion.click();
    }
}