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
    const menuSize = 40;
    const menuGraphics = scene.add.graphics();
    const hoverGraphics = scene.add.graphics();

    const drawIcon = (graphics: Phaser.GameObjects.Graphics, color: number) => {
      graphics.clear();
      graphics.lineStyle(4, color);
      const halfSize = menuSize / 2;
      const spacing = 10;
      graphics.beginPath();
      graphics.moveTo(menuX - halfSize, menuY - spacing);
      graphics.lineTo(menuX + halfSize, menuY - spacing);
      graphics.moveTo(menuX - halfSize, menuY);
      graphics.lineTo(menuX + halfSize, menuY);
      graphics.moveTo(menuX - halfSize, menuY + spacing);
      graphics.lineTo(menuX + halfSize, menuY + spacing);
      graphics.strokePath();
    };

    drawIcon(menuGraphics, 0xffffff);
    drawIcon(hoverGraphics, 0x8f7a66);
    hoverGraphics.setVisible(false);

    const hitArea = scene.add
      .zone(menuX, menuY, menuSize + 20, menuSize + 20)
      .setInteractive({ useHandCursor: true });

    hitArea.on("pointerdown", () => this.onMenuClick());
    hitArea.on("pointerover", () => {
      menuGraphics.setVisible(false);
      hoverGraphics.setVisible(true);
    });
    hitArea.on("pointerout", () => {
      menuGraphics.setVisible(true);
      hoverGraphics.setVisible(false);
    });

    this.add([this.goldText, this.goldIcon, menuGraphics, hoverGraphics, hitArea]);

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
