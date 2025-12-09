var params = {
    fullscreen: true
};
var elem = document.body;

const SPEED = 10;


class Player {
    constructor(position, two, wall_width) {
        this.pos = new Two.Vector(0, two.height / 2);
        if (position == "left") {
            this.pos.x = two.width / 2 - wall_width / 2 + 5;
        } else {
            this.pos.x = two.width / 2 + wall_width / 2 - 5;
        }
        this.player = two.makeRectangle(this.pos.x, this.pos.y, 10, 100);
        this.player.fill = "#ff0000";
    }

    moveUp(speed) {
        this.pos.y -= speed;
    }

    moveDown(speed) {
        this.pos.y += speed;
    }

    render(two) {
        this.player.position.set(this.pos.x, this.pos.y);
    }
}


class Ball {
    constructor(x, y, two, speed) {
        this.pos = new Two.Vector(x, y);
        this.ball = two.makeCircle(this.pos.x, this.pos.y, 15);
        this.ball.fill = "#00ff00"
        this.speed = speed;
        const alpha = Math.random() * Math.PI * 2;
        this.translation = new Two.Vector(Math.sin(alpha) * this.speed, Math.cos(alpha) * this.speed);
        console.log(this.translation)
    }

    render(wall) {
        this.pos = this.pos.add(this.translation);
        if ((this.pos.x + 15 >= wall.position.x + wall.width / 2) || (this.pos.x - 15 <= wall.position.x - wall.width / 2)) {
            this.translation.x = -this.translation.x;
        } else if ((this.pos.y + 15 >= wall.position.y + wall.height / 2) || (this.pos.y - 15 <= wall.position.y - wall.height / 2)) {
            this.translation.y = -this.translation.y;
        }
        this.ball.position.set(this.pos.x, this.pos.y);
    }
}

class PongGame {
    constructor(width, height, elem) {
        this.height = height;
        this.width = width;
        this.two = new Two(params).appendTo(elem);
        this.wall = this.two.makeRectangle(this.two.width / 2, this.two.height / 2, this.width, this.height);
        this.player_left = new Player("left", this.two, this.wall.width);
        this.player_right = new Player("right", this.two, this.wall.width);
        this.ball = new Ball(this.two.width / 2, this.two.height / 2, this.two, 1);
    }

    movePlayerUp(speed, player) {
        if (player == "left") {
            this.player_left.moveUp(speed)
        } else {
            this.player_right.moveUp(speed);
        }
    }

    movePlayerDown(speed, player) {
        if (player == "left") {
            this.player_left.moveDown(speed)
        } else {
            this.player_right.moveDown(speed);
        }
    }

    render() {
        this.player_left.render(this.two);
        this.player_right.render(this.two);
        this.ball.render(this.wall);
    }
}

const game = new PongGame(700, 600, elem, "left");

// Bind a function to scale and rotate the group to the animation loop.
game.two.bind('update', update);
// Finally, start the animation loop
game.two.play();


document.addEventListener('keydown', function (event) {
    console.log('Key pressed:', event.key);
    console.log('Key code:', event.code);

    // Example: Arrow key handling
    switch (event.key) {
        case 'ArrowUp':
            // Move object up
            game.movePlayerUp(SPEED, "left");
            break;
        case 'ArrowDown':
            // Move object down
            game.movePlayerDown(SPEED, "left");
            break;
        case 'ArrowLeft':
            // Move object left
            game.movePlayerUp(SPEED, "right");
            break;
        case 'ArrowRight':
            // Move object right
            game.movePlayerDown(SPEED, "right");
            break;
    }
});

document.addEventListener('keyup', function (event) {
    console.log('Key released:', event.key);
});

function update(frameCount) {
    game.render();
}