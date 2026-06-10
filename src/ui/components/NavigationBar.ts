import Phaser from 'phaser';
import { LAYOUT } from '../../constants/Layout';
import { LocaleManager } from '../../managers/LocaleManager';

export type NavTab = 'GARDEN' | 'TRADE' | 'ACHIEVEMENTS' | 'ATLAS';

export class NavigationBar extends Phaser.GameObjects.Container {
    private navButtons: Record<NavTab, Phaser.GameObjects.Sprite> = {} as any;
    private onTabSwitch: (tab: NavTab) => void;
    private activeTab: NavTab = 'GARDEN';
    private localeManager: LocaleManager;

    constructor(scene: Phaser.Scene, localeManager: LocaleManager, y: number, onTabSwitch: (tab: NavTab) => void) {
        super(scene, 0, y);
        this.onTabSwitch = onTabSwitch;
        this.localeManager = localeManager;

        const spacing = 170;
        const startX = LAYOUT.CENTER_X - (spacing * 1.5);

        this.navButtons.GARDEN = this.createNavButton(startX, 8, 'btn_garden', 'GARDEN');
        this.navButtons.TRADE = this.createNavButton(startX + spacing, 8, 'btn_trade', 'TRADE');
        this.navButtons.ACHIEVEMENTS = this.createNavButton(startX + spacing * 2 + 5, 8, 'btn_achievements', 'ACHIEVEMENTS');
        this.navButtons.ATLAS = this.createNavButton(startX + spacing * 3 + 7, 8, 'btn_atlas', 'ATLAS');

        this.add([
            this.navButtons.GARDEN,
            this.navButtons.TRADE,
            this.navButtons.ACHIEVEMENTS,
            this.navButtons.ATLAS
        ]);

        this.updateVisuals();
        
        // Refresh visuals on locale change if needed (though buttons are mostly icons, 
        // some might have text or tooltips in the future)
        this.localeManager.subscribeLocale(() => this.updateVisuals());
        
        scene.add.existing(this);
    }

    private createNavButton(x: number, y: number, key: string, tab: NavTab) {
        const hoverGraphics = this.scene.add.graphics();
        this.add(hoverGraphics);

        const btn = this.scene.add.sprite(x, y, key).setInteractive({ useHandCursor: true });
        btn.setScale(160 / btn.width);

        btn.on('pointerover', () => {
            hoverGraphics.fillStyle(0x8f7a66, 0.3);
            hoverGraphics.fillRoundedRect(
                x - (160 / 2) - 5,
                y - (btn.height * btn.scaleY / 2) - 5,
                160 + 10,
                (btn.height * btn.scaleY) + 10,
                10
            );
        });

        btn.on('pointerout', () => {
            hoverGraphics.clear();
        });

        btn.on('pointerdown', () => {
            this.activeTab = tab;
            this.updateVisuals();
            this.onTabSwitch(tab);
        });
        return btn;
    }

    public updateVisuals() {
        this.navButtons.GARDEN.setTexture('btn_garden');
        this.navButtons.TRADE.setTexture('btn_trade');
        this.navButtons.ACHIEVEMENTS.setTexture('btn_achievements');
        this.navButtons.ATLAS.setTexture('btn_atlas');

        switch (this.activeTab) {
            case 'GARDEN': this.navButtons.GARDEN.setTexture('btn_garden_active'); break;
            case 'TRADE': this.navButtons.TRADE.setTexture('btn_trade_active'); break;
            case 'ACHIEVEMENTS': this.navButtons.ACHIEVEMENTS.setTexture('btn_achievements_active'); break;
            case 'ATLAS': this.navButtons.ATLAS.setTexture('btn_atlas_active'); break;
        }
    }

    public setActiveTab(tab: NavTab) {
        this.activeTab = tab;
        this.updateVisuals();
    }
}
