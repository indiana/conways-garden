import Phaser from "phaser";
import { STYLES } from "../../constants/Styles";
import { LAYOUT } from "../../constants/Layout";
import { GameStateManager } from "../../managers/GameStateManager";
import { LocaleManager } from "../../managers/LocaleManager";

export class TopBar extends Phaser.GameObjects.Container {
  private goldText: Phaser.GameObjects.Text;
  private goldIcon: Phaser.GameObjects.Sprite;
  private onMenuClick: () => void;
  private localeManager: LocaleManager;

  constructor(
    scene: Phaser.Scene,
    gsm: GameStateManager,
    localeManager: LocaleManager,
    onMenuClick: () => void,
  ) {
    super(scene, 0, 0);
    this.onMenuClick = onMenuClick;
    this.localeManager = localeManager;

    // Gold Display
    const y = LAYOUT.TOP_BAR_Y;
    this.goldText = scene.add.text(40, y, "0", STYLES.GOLD).setOrigin(0, 0.5);
    this.goldIcon = scene.add.sprite(0, y, "ui_gold").setOrigin(0, 0.5);
    this.goldIcon.setScale(75 / this.goldIcon.width);

    // Hamburger Icon
    const menuX = LAYOUT.WIDTH - 40;
    const menuY = y;
    const menuSize = 30;
    const menuGraphics = scene.add.graphics();

    menuGraphics.lineStyle(4, 0xffffff, 1);
    const lineSpacing = 10;
    const startY = menuY - lineSpacing;
    menuGraphics.beginPath();
    menuGraphics.moveTo(menuX - menuSize / 2, startY);
    menuGraphics.lineTo(menuX + menuSize / 2, startY);
    menuGraphics.moveTo(menuX - menuSize / 2, startY + lineSpacing);
    menuGraphics.lineTo(menuX + menuSize / 2, startY + lineSpacing);
    menuGraphics.moveTo(menuX - menuSize / 2, startY + lineSpacing * 2);
    menuGraphics.lineTo(menuX + menuSize / 2, startY + lineSpacing * 2);
    menuGraphics.strokePath();

    const hoverGraphics = scene.add.graphics();
    hoverGraphics.fillStyle(0xffffff, 0.2);
    hoverGraphics.fillRoundedRect(menuX - menuSize / 2 - 10, menuY - menuSize / 2 - 10, menuSize + 20, menuSize + 20, 8);
    hoverGraphics.setVisible(false);

    const hitArea = scene.add
      .zone(menuX, menuY, menuSize + 20, menuSize + 20)
      .setInteractive({ useHandCursor: true });

    hitArea.on("pointerover", () => hoverGraphics.setVisible(true));
    hitArea.on("pointerout", () => hoverGraphics.setVisible(false));
    hitArea.on("pointerdown", () => this.onMenuClick());

    this.add([this.goldText, this.goldIcon, hoverGraphics, menuGraphics, hitArea]);

    // Subscribe to gold changes
    gsm.subscribeGold((gold) => this.updateGold(gold));

    // Refresh on locale change (if top bar had text other than numbers)
    this.localeManager.subscribeLocale(() => {});

    scene.add.existing(this);
  }

  private updateGold(gold: number) {
    this.goldText.setText(`${gold}`);
    this.goldIcon.setX(this.goldText.x + this.goldText.width + 10);
  }
}
