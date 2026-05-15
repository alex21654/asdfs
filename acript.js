document.addEventListener('DOMContentLoaded', () => 
    const vini = document.querySelector('.vini')
    const grid = document.querySelector('.grid')
    let gravity = 0.9
    let estaBotant = false;



    function control(tecla) {
        if (tecla.code == 'Space') {
            if (!estaBotant) {
                jump();
            }
        }
        if (tecla.key == 'a') {
            transformar();
        }
        if (tecla.key == 'ñ') {
            humanizar()
        }
    })
function transformar() {
    vini.style.backgroundImage = "url('./bobi.png')"
    vini.style.height = '160px'
}

function humanizar() {
    vini.style.backgroundImage = "url('./patrici.png')"
    vini.style.height = '214px'
}


let position = 0;
function jump() {
    let count = 0;
    let puja = setInterval(function () {
        if (count == 15) {
            clearInterval(puja)
            let baixa = setInterval(function () {
                if (count == 0) {
                    clearInterval(baixa)
                }
                position -= 5;
                count--;
                position = position * gravity;
                vini.style.bottom = position + 'px';
            }, 20)
        }
        position += 30;
        count++;
        position = position * gravity;
        vini.style.bottom = position + 'px';

    }, 20)
}

function generaObs() {
    let posicio = 1800;
    const obj = document.createElement('div')
    obj.classList.add('balonPlaya')
    grid.appendChild(obj)
    bottom = 0
    right = 0

    let mueve = setInterval(function () {
        if (posicio < 0) {
            clearInterval(mueve)
        }
    }

    )

}
posicio -= 15
obj.style.left = posició + 'px'

function generaObs() {
    let posicio = 1800;
    const obj = document.createElement('div')
    obj.classList.add('espátula')
    grid.appendChild(obj)

    let mueve = setInterval(function () {
        if (posicio < 0) {
            clearInterval(mueve)
            bottom = 15
            right = 0
        }
    }

    )

}
posicio -= 15
obj.style.left = posició + 'px'



