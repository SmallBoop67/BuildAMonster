class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;

        this.Skey = null;
        this.Fkey = null;

        this.Akey = null;
        this.Dkey = null;

        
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

        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");

        my.sprite.leg1 = this.add.sprite(this.bodyX+50,this.bodyY+150, "monsterParts", "leg_blueA.png");
        my.sprite.leg2 = this.add.sprite(this.bodyX-50,this.bodyY+150, "monsterParts", "leg_blueA.png");
        my.sprite.leg2.setFlipX(true); 

        my.sprite.arm1 = this.add.sprite(this.bodyX+100,this.bodyY+50, "monsterParts", "arm_redE.png");
        my.sprite.arm2 = this.add.sprite(this.bodyX-100,this.bodyY+50, "monsterParts", "arm_redE.png");
        my.sprite.arm2.setFlipX(true);

        my.sprite.eye = this.add.sprite(this.bodyX,this.bodyY-50, "monsterParts", "eye_blue.png");

        my.sprite.mouth = this.add.sprite(this.bodyX,this.bodyY, "monsterParts", "mouthA.png");

        my.sprite.ant = this.add.sprite(this.bodyX,this.bodyY-100, "monsterParts", "detail_blue_antenna_small.png");

        my.sprite.horn1 = this.add.sprite(this.bodyX+50,this.bodyY-80, "monsterParts", "detail_blue_horn_large.png");
        my.sprite.horn2 = this.add.sprite(this.bodyX-50,this.bodyY-80, "monsterParts", "detail_blue_horn_large.png");
        my.sprite.horn2.setFlipX(true);

        my.sprite.fang = this.add.sprite(this.bodyX,this.bodyY, "monsterParts", "mouth_closed_fangs.png");
        my.sprite.fang.setVisible(false);
        my.sprite.fang.setFlipY(true);


        this.Skey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.Fkey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);

        this.Akey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.Dkey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);

        
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability
        if (Phaser.Input.Keyboard.JustDown(this.Skey)) {
            my.sprite.mouth.setVisible(true);
            my.sprite.fang.setVisible(false);
	    }

        if (Phaser.Input.Keyboard.JustDown(this.Fkey)) {
            my.sprite.fang.setVisible(true);
            my.sprite.mouth.setVisible(false);
	    }

        if (this.Akey.isDown) {
            my.sprite.body.x -= 2;
            my.sprite.leg1.x -= 2;
            my.sprite.leg2.x -= 2;
            my.sprite.arm1.x -= 2;
            my.sprite.arm2.x -= 2;
            my.sprite.eye.x -= 2;
            my.sprite.mouth.x -= 2;
            my.sprite.ant.x -= 2;
            my.sprite.horn1.x -= 2;
            my.sprite.horn2.x -= 2;
            my.sprite.fang.x -= 2;


	    }

        if (this.Dkey.isDown) {
            my.sprite.body.x += 2;
            my.sprite.leg1.x += 2;
            my.sprite.leg2.x += 2;
            my.sprite.arm1.x += 2;
            my.sprite.arm2.x += 2;
            my.sprite.eye.x += 2;
            my.sprite.mouth.x += 2;
            my.sprite.ant.x += 2;
            my.sprite.horn1.x += 2;
            my.sprite.horn2.x += 2;
            my.sprite.fang.x += 2;


	    }
    }

}