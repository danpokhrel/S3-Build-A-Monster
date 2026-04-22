class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;
        
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability

        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");
        
        // Add legs (2 legs, feet pointing out)
        my.sprite.legLeft = this.add.sprite(this.bodyX - 40, this.bodyY + 120, "monsterParts", "leg_greenA.png");
        my.sprite.legRight = this.add.sprite(this.bodyX + 40, this.bodyY + 120, "monsterParts", "leg_greenB.png");
        my.sprite.legLeft.setFlipX(true); // flip left leg so feet point out

        // Add arms (one per side)
        my.sprite.armLeft = this.add.sprite(this.bodyX - 100, this.bodyY + 40, "monsterParts", "arm_greenA.png");
        my.sprite.armRight = this.add.sprite(this.bodyX + 90, this.bodyY + 40, "monsterParts", "arm_greenB.png");
        my.sprite.armLeft.setFlipX(true); // flip left arm

        // Add head accessories (antenna and ears)
        my.sprite.antenna = this.add.sprite(this.bodyX, this.bodyY - 110, "monsterParts", "detail_green_antenna_large.png");
        my.sprite.earLeft = this.add.sprite(this.bodyX - 60, this.bodyY - 70, "monsterParts", "detail_green_ear.png");
        my.sprite.earLeft.setFlipX(true);
        my.sprite.earRight = this.add.sprite(this.bodyX + 70, this.bodyY - 70, "monsterParts", "detail_green_ear_round.png");

        // Add eyes (2 eyes)
        my.sprite.eyeLeft = this.add.sprite(this.bodyX - 30, this.bodyY - 40, "monsterParts", "eye_human_green.png");
        my.sprite.eyeRight = this.add.sprite(this.bodyX + 30, this.bodyY - 40, "monsterParts", "eye_human_green.png");

        // Add mouth (initially smiling)
        my.sprite.mouth = this.add.sprite(this.bodyX, this.bodyY + 10, "monsterParts", "mouth_closed_happy.png");

        // Add keyboard input
        this.sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.fKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);
        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability

        // Handle mouth expression changes
        if (Phaser.Input.Keyboard.JustDown(this.sKey)) {
            my.sprite.mouth.setFrame("mouth_closed_happy.png");
        }
        if (Phaser.Input.Keyboard.JustDown(this.fKey)) {
            my.sprite.mouth.setFrame("mouth_closed_fangs.png");
        }

        // Handle movement
        if (this.aKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x -= 2;
            }
        }
        if (this.dKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x += 2;
            }
        }
       
    }

}