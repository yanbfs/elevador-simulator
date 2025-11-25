(function (){

    /* ------------------------------
        CRIAÇÃO DOS ANDARES
    ------------------------------ */

    const createGroundFloor = () => {
        const windowEl = document.createElement('div');
        windowEl.classList.add('window');

        const groundFloor = document.createElement('div');
        groundFloor.classList.add('ground-floor');
        groundFloor.setAttribute('number-floor', 't');
        groundFloor.appendChild(windowEl);

        return groundFloor;
    };

    const createFloor = num => {
        const door = document.createElement('div');
        door.classList.add('door');

        const floor = document.createElement('div');
        floor.classList.add('floor');
        floor.setAttribute('number-floor', num);
        floor.appendChild(door);

        return floor;
    };

    const createFloors = () => {
        document.querySelectorAll('[floors]').forEach(el => {
            const qty = +el.getAttribute('floors');

            for (let i = qty; i > 0; i--) {
                el.appendChild(createFloor(i));
            }

            el.appendChild(createGroundFloor());
        });
    };


    /* ------------------------------
        ELEVADOR
    ------------------------------ */

    const getFloorHeight = () =>
        document.querySelector('[number-floor="t"]').offsetHeight;

    const createElevator = () => {
        const pit = document.querySelector('.pit');

        const elevator = document.createElement('div');
        elevator.classList.add('elevator');
        elevator.style.height = `${getFloorHeight()}px`;
        elevator.style.bottom = '0px'; // garante posição inicial

        pit.appendChild(elevator);
    };

    const getElevator = () => document.querySelector('.elevator');

    const getElevatorPosition = () =>
        parseInt(getElevator().style.bottom) || 0;

    const isMoving = () =>
        getElevator().hasAttribute('on-the-move');

    const setMoving = flag => {
        const elev = getElevator();
        flag ? elev.setAttribute('on-the-move', '')
             : elev.removeAttribute('on-the-move');
    };


    /* ------------------------------
        INTERFACE / DISPLAY / BOTÕES
    ------------------------------ */

    const updateDisplay = text =>
        document.querySelector('.display-elevator').textContent = text;

    const highlightButton = dest =>
        document.querySelector(`[destination="${dest}"]`)?.classList.add('emphasis');

    const unhighlightButton = dest =>
        document.querySelector(`[destination="${dest}"]`)?.classList.remove('emphasis');


    /* ------------------------------
        MOVIMENTO DO ELEVADOR
    ------------------------------ */

    const moveElevatorTo = floor => {
        if (isMoving()) return;

        const elevator = getElevator();
        const floorHeight = getFloorHeight();

        const targetFloor = floor === 't' ? 0 : +floor;
        const targetPos = targetFloor * floorHeight;
        const currentPos = getElevatorPosition();

        const goingUp = targetPos > currentPos;
        const velocity = goingUp ? 10 : -10;

        setMoving(true);
        highlightButton(floor);

        updateDisplay(goingUp ? 'Subindo' : 'Descendo');

        const timer = setInterval(() => {

            let newPos = getElevatorPosition() + velocity;
            const arrived = goingUp ? newPos >= targetPos
                                    : newPos <= targetPos;

            elevator.style.bottom = arrived ? `${targetPos}px` : `${newPos}px`;

            if (arrived) {
                clearInterval(timer);
                setMoving(false);
                unhighlightButton(floor);

                updateDisplay(
                    floor === 't' ? 'Térreo' : `${floor} Andar`
                );
            }

        }, 30);
    };


    /* ------------------------------
        EVENTOS DOS BOTÕES
    ------------------------------ */

    const initButtons = () => {
        document.querySelectorAll('[destination]').forEach(btn => {
            btn.addEventListener('click', () => {
                moveElevatorTo(btn.getAttribute('destination'));
            });
        });
    };


    /* ------------------------------
        INICIALIZAÇÃO
    ------------------------------ */

    const init = () => {
        createFloors();
        createElevator();
        initButtons();
    };

    init();

})();
