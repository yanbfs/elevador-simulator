(function (){
    //pavement
    function createGroundFloor(){
        const window = document.createElement('div')
        window.classList.add('window')

        const groundFloor = document.createElement('div')
        groundFloor.classList.add('ground-floor')
        groundFloor.setAttribute('number-floor', 't')
        groundFloor.appendChild(window)

        return groundFloor
    }

    function createFloor(numberFloor){
        const door = document.createElement('div')
        door.classList.add('door')

        const floor = document.createElement('div')
        floor.classList.add('floor')
        floor.setAttribute('number-floor', numberFloor)
        floor.appendChild(door)

        return floor
    }

    function createFloors(){
        const  elementWithFloors = document.querySelectorAll('[floors]')
        elementWithFloors.forEach(elWithFloor => {
            const qtd = +elWithFloor.getAttribute('floors')
    
            for(let i=qtd; i>0;i--){
                elWithFloor.appendChild(createFloor(i))
            }
    
            elWithFloor.appendChild(createGroundFloor())
        });
    }

    createFloors()

    //elevator    
    function floorHeight(){
        const floor = document.querySelector('[number-floor="t"]')
        return floor.offsetHeight
    }
    
    function createElevator(){
        const pit = document.querySelector('.pit')
        
        const elevator = document.createElement('div')
        elevator.classList.add('elevator')
        elevator.style.height = `${floorHeight()}px`
        
        pit.appendChild(elevator)
    }
    
    function getElevatorPosition(){
        const elevator = document.querySelector('.elevator')
        return +elevator.style.bottom.replace(/\D/g,'')
    }
    
    function updateDisplayElevator(text){
        const diplayElevator = document.querySelector('.display-elevator')
        diplayElevator.innerHTML = text
    }

    function startMovement(){
        const elevator = document.querySelector('.elevator')
        elevator.setAttribute('on-the-move', '')
    }

    function endMovement(){
        const elevator = document.querySelector('.elevator')
        elevator.removeAttribute('on-the-move')
    }

    function onTheMove(){
        const elevator = document.querySelector('.elevator')
        return elevator.hasAttribute('on-the-move')
    }

    function highlightButton(destination){
        const buttomControl = document.querySelector(`[destination="${destination}"]`)
        buttomControl.classList.add('emphasis')
    }

    function turnOffHighlightButton(destination){
        const buttomControl = document.querySelector(`[destination="${destination}"]`)
        buttomControl.classList.remove('emphasis')
    }

    function moveElevatorTo(floor){
        if(onTheMove()) return

        startMovement()
        highlightButton(floor)

        const number = floor === 't' ? 0 : +floor
        const elevator = document.querySelector('.elevator')
        //elevator.style.bottom = `${(number * floorHeight())}px`
        const startPosition = getElevatorPosition()
        const endPosition = number * floorHeight()
        const rising = endPosition>startPosition

        updateDisplayElevator(rising ? 'Subindo':'Descendo')
        
        let timer = setInterval(()=>{
            const newPosition  = getElevatorPosition() + (rising ? 10 : -10)
            const finished = rising ? newPosition>=endPosition : newPosition<=endPosition
            elevator.style.bottom = finished ? `${endPosition}px`: `${newPosition}px`
            if (finished){
                clearInterval(timer)
                updateDisplayElevator(floor === 't' ? 'Térreo':`${floor} Andar`)
                endMovement()
                turnOffHighlightButton(floor)
            }
        },30)
    }
    
    function pressElevatorButton(){
        const buttons = document.querySelectorAll('[destination]')
        buttons.forEach(buttom=>{
            const destination = buttom.getAttribute('destination')
            buttom.onclick = function (){
                moveElevatorTo(destination)
            }
        })
    }

    pressElevatorButton()
    createElevator()

})()