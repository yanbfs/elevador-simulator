(function (){
    const elStreak = document.querySelectorAll('[streaks]')
    elStreak.forEach(el => {
        // console.log(el)
        const qtd = +el.getAttribute('streaks')
        // console.log(typeof qtd)
        for (let i=0; i < qtd; i++){
            const streak = document.createElement('div')
            streak.classList.add('streaks')
            el.appendChild(streak)
        }
    })
})()

